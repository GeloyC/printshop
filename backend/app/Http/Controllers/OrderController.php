<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

use App\Models\OrderItem;
use App\Models\CartItem;
use App\Models\OrderStatusHistories;
use App\Models\Order;
use App\Models\Service;
use App\Models\Notification;

use App\Enums\OrderStatus;
use App\Enums\NotificationType;

class OrderController extends Controller
{

    public function checkout(Request $request) {

        $validated = $request->validate([
            'items' => ['required', 'array', 'min:1'],
            'items.*.slug' => ['required', 'string', 'exists:services,slug'],
            'items.*.file_url' => ['required', 'string'],
            'items.*.metadata' => ['required', 'array'],
            'items.*.configuration' => ['required', 'array'],
            'items.*.additional_instruction' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'items.*.quantity' => ['required', 'integer'],
            'items.*.unit_price' => ['required', 'numeric', 'decimal:0,2'],
            'items.*.total_price' => ['required', 'numeric', 'decimal:0,2'],
        ]);

        
        $order = DB::transaction(function () use ( $validated ) {

            $order = Order::create([
                'id' => (string) Str::uuid7(),
                'user_id' => auth()->id(),
                'status' => OrderStatus::OrderPlaced
            ]);

            if (!$order->exists || !$order->id) {
                throw new \Exception('Order does not exist or has no ID.');
            }

            OrderStatusHistories::create([
                'order_id' => $order->id,
                'status' => $order->status,
                'updated_at' => now(),
            ]);
            

            $slugs = collect($validated['items'])
                ->pluck('slug')
                ->unique();

            $services = Service::query()
                ->select('id', 'slug')
                ->whereIn('slug', $slugs)
                ->get()
                ->keyBy('slug');


            if (!$order->exists || !$order->id) {
                throw new \Exception('Order does not exist or has no ID.');
            }

            
            $order->items()->createMany(
                array_map(fn ($item) => [
                    'service_id' => $services[$item['slug']]->id,
                    'file_url' => $item['file_url'],
                    'metadata' => $item['metadata'],
                    'configuration' => $item['configuration'],
                    'slug' => $item['slug'],
                    'additional_instruction' => $item['additional_instruction'] ?? null,
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'total_price' => $item['total_price']
                ], $validated['items'])
            );

            DB::insert("
                INSERT INTO notifications (
                    user_id,
                    type,
                    title,
                    message,
                    target_url,
                    created_at,
                    read_at
                ) VALUES (
                    ?, ?, ?, ?, ?, ?, ? 
                )
            ", [
                $order->user_id,
                NotificationType::OrderNotification->value,
                OrderStatus::OrderPlaced->value,
                "Your order {$order->reference_number} is successfully placed!",
                "/order/{$order->reference_number}",
                now(),
                null
            ]);

            CartItem::query()
            ->where('user_id', auth()->id())
            ->delete();

            return $order;
        });

        

        return response()->json([
            'message' => 'Order successfully placed!',
            'order' => $order->load('items')
        ], 201);
    }


    public function getOrderCounts(Request $request)
    {   
        $userId = auth()->id();
        $orders = Order::query()
            ->when($request->status, function ($query, $status) {
                $query->where('status', $status);
            })
            ->latest()
            ->paginate(10);

        $orderCounts = Order::query()
            ->select('status', DB::raw('COUNT(*) as total'))
            ->where('user_id', $userId)
            ->groupBy('status')
            ->pluck('total', 'status');

        return response()->json([
            'orders' => $orders,
            'counts' => $orderCounts
        ]);
    }

    public function getOrdersByStatus (Request $request) {
        
        $userId = auth()->id();
        $status = $request->query('status');

        $sql = "
            SELECT
                orders.id,
                orders.reference_number,
                orders.status,
                orders.updated_at,
                COUNT(orderItems.file_url) AS number_of_files,
                SUM(orderItems.total_price) AS total_paid

            FROM orders

            JOIN order_items AS orderItems
                ON orderItems.order_id = orders.id

            WHERE orders.user_id = ?
        ";

        $params = [$userId];

        if (!empty($status)) {
            $sql .= " AND orders.status = ?";
            $params[] = $status;
        }

        $sql .= "
            GROUP BY
                orders.id,
                orders.reference_number,
                orders.status,
                orders.updated_at
            ORDER BY orders.updated_at DESC
        ";

        $orders = DB::select($sql, $params);
        return response()->json($orders);
    }


    


    public function getOrderPlacedCount () {
        $userId = auth()->id();

        $orderCount = Order::query()
            ->where('status', 'Order placed')
            ->where('user_id', $userId)
            ->count();

        return response()->json($orderCount);
    }


    public function getOrderItemData (String $reference_number) {
        $userId = auth()->id();

        $validator = Validator::make(
            ['reference_number' => $reference_number],
            [
                'reference_number' => ['required', 'string', 'exists:orders,reference_number'],
            ]
        );

        $orderItem = DB::select("
            SELECT
                o.id,
                o.reference_number,
                o.status,
                o.rfp_proof_image_url,
                o.is_rated,
                o.created_at,
                o.updated_at,

                COALESCE(SUM(oi.total_price), 0) AS order_total,

                u.name AS customer_name,
                u.id AS user_id,

                COALESCE(
                    (
                        SELECT JSON_AGG(
                            JSON_BUILD_OBJECT(
                                'id', osh.id,
                                'status', osh.status,
                                'updated_at', osh.updated_at
                            )
                            ORDER BY osh.updated_at ASC
                        )
                        FROM order_status_histories AS osh
                        WHERE osh.order_id = o.id
                    ),
                    '[]'::json
                ) AS order_status_histories,

                COALESCE(
                    JSON_AGG(
                        JSON_BUILD_OBJECT(
                            'id', oi.id,
                            'file_url', oi.file_url,
                            'service_name', s.name,
                            'metadata', oi.metadata,
                            'configuration', oi.configuration,
                            'slug', oi.slug,
                            'additional_instruction', oi.additional_instruction,
                            'quantity', oi.quantity,
                            'unit_price', oi.unit_price,
                            'total_price', oi.total_price
                        )
                    ) FILTER (WHERE oi.id IS NOT NULL),
                    '[]'::json
                ) AS order_items

            FROM orders AS o

            LEFT JOIN order_items AS oi
                ON oi.order_id = o.id
            LEFT JOIN users AS u
                ON o.user_id = u.id
            LEFT JOIN services AS s
                ON s.id = oi.service_id

            WHERE
                o.user_id = ?
                AND o.reference_number = ?    

            GROUP BY
                o.id,
                u.name,
                u.id;
        ", 
        [$userId, $reference_number]);

        return response()->json($orderItem[0] ?? null);
    }


    public function getOrdersAdmin (Request $request) {
        
        $referenceNumber = $request->query('reference_number');

        $page = max(1, (int) $request->query('page', 1));
        $limit = 20;
        $offset = ($page - 1) * $limit;

        $itemTotal = DB::selectOne("
            SELECT COUNT(*) AS total
            FROM orders AS o
            INNER JOIN users AS u
                ON u.id = o.user_id
            WHERE reference_number ILIKE ?
        ", ["%{$referenceNumber}%"])->total;

        $pageCount = (int) ceil($itemTotal / $limit);

        $orders = DB::select("
            SELECT 
                o.id,
                o.reference_number,
                u.name AS customer_name,
                o.status,
                o.updated_at
            FROM orders AS o
            INNER JOIN users AS u
                ON u.id = o.user_id
            WHERE o.reference_number ILIKE ?
            ORDER BY 
                o.created_at DESC
            LIMIT ?
            OFFSET ?
        ", [
            "%{$referenceNumber}%",
            $limit,
            $offset
        ]);

        return response()->json([
            'data' => $orders,
            'pagination' => [
                'current_page' => $page,
                'per_page' => $limit,
                'total_items' => (int) $itemTotal,
                'total_pages' => $pageCount,
                'offset' => $offset,
                'has_next_page' => $page < $pageCount,
                'has_previous_page' => $page > 1
            ]
        ]);
    }


    public function getOrderDataFromAdmin (String $reference_number) {

        $validator = Validator::make(
            ['reference_number' => $reference_number],
            [
                'reference_number' => ['required', 'string', 'exists:orders,reference_number'],
            ]
        );

        $validated = $validator->validate();

        $order = DB::select("
            SELECT
                o.id,
                o.reference_number,
                o.status,
                o.rfp_proof_image_url,
                o.is_rated,
                o.created_at,
                o.updated_at,

                COALESCE(SUM(oi.total_price), 0) AS order_total,

                u.name AS customer_name,
                u.id AS user_id,

                COALESCE(
                    (
                        SELECT JSON_AGG(
                            JSON_BUILD_OBJECT(
                                'id', osh.id,
                                'status', osh.status,
                                'updated_at', osh.updated_at
                            )
                            ORDER BY osh.updated_at ASC
                        )
                        FROM order_status_histories AS osh
                        WHERE osh.order_id = o.id
                    ),
                    '[]'::json
                ) AS order_status_histories,

                COALESCE(
                    JSON_AGG(
                        JSON_BUILD_OBJECT(
                            'id', oi.id,
                            'file_url', oi.file_url,
                            'metadata', oi.metadata,
                            'configuration', oi.configuration,
                            'slug', oi.slug,
                            'service_name', s.name,
                            'additional_instruction', oi.additional_instruction,
                            'quantity', oi.quantity,
                            'unit_price', oi.unit_price,
                            'total_price', oi.total_price
                        )
                    ) FILTER (WHERE oi.id IS NOT NULL),
                    '[]'::json
                ) AS order_items

            FROM orders AS o

            LEFT JOIN order_items AS oi
                ON oi.order_id = o.id
            LEFT JOIN users AS u
                ON o.user_id = u.id
            LEFT JOIN services AS s
                ON s.id = oi.service_id

            WHERE
                o.reference_number = ?
                
            GROUP BY
                o.id,
                u.name,
                u.id;
        ", [ $validated['reference_number'] ]);

        return response()->json($order[0] ?? null);
    }



    public function updateOrderStatus (Request $request) {

        $validated = $request->validate([
            'status' => ['required', Rule::enum(OrderStatus::class)],
            'reference_number' => ['required', 'string', 'exists:orders,reference_number']
        ]);

        
        DB::transaction(function () use ($validated) {
            
            $referenceNumber = $validated['reference_number'];
            $status = $validated['status'];
            $notificationMessage = null;

            $orders = Order::where(
                'reference_number',
                $referenceNumber
            )->firstOrFail();

            DB::update("
                UPDATE orders
                SET 
                    status = ?,
                    updated_at = NOW()
                WHERE reference_number = ?
            ", [$status ,$referenceNumber]);

            DB::insert("
                INSERT INTO order_status_histories
                    (id, order_id, status, updated_at)
                VALUES (?, ?, ?, NOW())
            ", [
                Str::uuid7(),
                $orders->id,
                $status, 
            ]);


            switch ($status) {
                case OrderStatus::OrderConfirmed->value:
                    $message = 'confirmed';
                    break;
                case OrderStatus::Processing->value:
                    $message = 'processing';
                    break;
                case OrderStatus::ReadyForPickup->value:
                    $message = 'ready for pickup';
                    break;
                case OrderStatus::Completed->value:
                    $message = 'completed';
                    break;
                case OrderStatus::Cancelled->value:
                    $message = 'succesfully cancelled';
                    break;
                default:
                    $message = null;
            }


            DB::insert("
                INSERT INTO notifications 
                    (
                        user_id,
                        type,
                        title,
                        message,
                        target_url,
                        created_at
                    )
                VALUES 
                    ( ?, ?, ?, ?, ?, NOW())
            ", [
                $orders->user_id,
                NotificationType::OrderNotification->value,
                $status,
                "Your order {$referenceNumber} is {$message}.",
                "/order/{$referenceNumber}"
            ]);
        });


        return response()->json([
            'message'=>'status updated',
        ]);
    }

    public function uploadReadyForPickUpImageProof (Request $request, String $reference_number) {

        $validated = $request->validate([
            'file' => [
                'required',
                'file',
                'mimes:png,jpeg,jpg',
                'max:20480'
            ]
        ]);

        $validated_reference_number = Validator::make(
            ['reference_number'=>$reference_number],
            ['reference_number' => ['required', 'string', 'exists:orders,reference_number']]
        );
        $validatedReferenceNumber = $validated_reference_number->validate();


        $order = Order::query()
            ->where('reference_number', $validatedReferenceNumber['reference_number'] )
            ->firstOrFail();

        $file = $validated['file'];
        $filePath = $file->store(
            '/orders/rfp_proof_image',
            'r2'
        );
    
        $order->update([
            'rfp_proof_image_url'=>$filePath
        ]);

        return response()->json([
            'message'=>'proof image uploaded'
        ], 200);
    }


    public function downloadFile (String $id) {

        $item = OrderItem::findOrFail($id);
        $filePath = $item->file_url;
        $filename = basename($filePath);

        $mimeType = Storage::disk('r2')->mimeType($filePath);

        return Storage::disk('r2')->download(
            $filePath,
            $filename,
            [
                'Content-Type' => $mimeType,
            ]
        );
    }   


    public function cancelOrder (String $reference_number) {
        $userId = auth()->id();
        
        $orderItems = DB::transaction(function () use ($reference_number, $userId) {
            
            $order = Order::query()
                ->where('reference_number', $reference_number)
                ->where('user_id', $userId)
                ->lockForUpdate()
                ->firstOrFail();

            if ($order->status === OrderStatus::Cancelled) {
                return response()->json([
                    'message' => 'Order is already cancelled'
                ]);
            }

            if ($order->status !== OrderStatus::OrderPlaced) {
                throw ValidationException::withMessages([
                    'order' => 'This order can no longer be cancelled'
                ]);
            }

            $order->update(['status' => 'Cancelled']);

            $notification = DB::insert("
                INSERT INTO notifications 
                    (
                        user_id,
                        type,
                        title,
                        message,
                        target_url,
                        created_at
                    )
                VALUES 
                    ( ?, ?, ?, ?, ?, ?)
            ", [
                $userId,
                NotificationType::OrderNotification->value,
                OrderStatus::Cancelled->value,
                "Your order {$reference_number} is successfully cancelled.",
                "/order/{$reference_number}",
                now()
            ]);

            return OrderItem::query()
                ->select('id', 'file_url')
                ->where('order_id', $order->id)
                ->get();
        });

        $disk = Storage::disk('r2');

        foreach ($orderItems as $item) {
            if (!$item->file_url) {
                continue;
            }

            try {   
                $deleted = $disk->delete($item->file_url);

                if ($deleted) {
                    OrderItem::query()
                        ->where('id', $item->id)
                        ->where('file_url', $item->file_url)
                        ->update(['file_url' => null]);
                } else {
                    return response()->json([
                        'error'=>'Failed to delete cancelled order item file.',
                        'order_item_id' => $item->id,
                        'file_url' => $item->file_url
                    ]);
                }
            } catch (\Throwable $e) {
                return response()->json([
                    'error'=>'R2 cleanup failed for cancelled order item',
                    'order_item_id' => $item->id,
                    'file_url' => $item->file_url,
                    'error' => $e->getMessage()
                ]);
            }
        }

        return response()->json([
            'message' => 'order cancelled successfully'
        ]);
    }
}
