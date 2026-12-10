<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

use App\Models\Reviews;
use App\Models\Order;

class ReviewController extends Controller
{
    //
    public function sendReview(Request $request) {
        
        $validated = $request->validate([
            'user_id' => ['nullable', 'uuid'],
            'order_id' => ['required', 'uuid'],
            'is_anonymous' => ['required', 'boolean'],
            'message' => ['nullable', 'sometimes', 'string', 'max:5000'],
            'rating' => ['required', 'integer']
        ]);

        $transaction = DB::transaction(function () use ($validated) {
            
            $review = Reviews::create([
                'user_id' => $validated['user_id'] ?? null,
                'order_id' => $validated['order_id'],
                'is_anonymous' => $validated['is_anonymous'],
                'message' => $validated['message'] ?? null,
                'rating' => $validated['rating']
            ]);

            $orderItem = Order::query()
                ->where('id', $review->order_id)
                ->firstOrFail();

            Order::query()
                ->where('id', $review->order_id)
                ->update([ 'is_rated' => true]);

            return $review;
        });


        return response()->json([
            'message' => 'review sent successfully',
            $transaction
        ]);
    }


    public function getReviews () {
        // $reviews = Reviews::query()->get();
        $reviews = DB::select("
            SELECT
                rev.is_anonymous,
                rev.message,
                rev.rating,
                rev.created_at,
                u.name AS customer_name,
                o.reference_number
            FROM 
                reviews rev
            LEFT JOIN users u ON
                u.id = rev.user_id
            LEFT JOIN orders o ON
                o.id = rev.order_id;
        ");

        return response()->json($reviews);
    }
}
