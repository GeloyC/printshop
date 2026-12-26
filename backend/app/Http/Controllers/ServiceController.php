<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use App\Models\Service;

class ServiceController extends Controller
{
    // 
    public function index () {
        // retrieve all service
        $service = Service::query()
            ->select(
                'id',
                'thumbnail_url',
                'description',
                'name',
                'file_requirements',
                'slug',
                'is_active',
                'created_at',
                'base_price'
            )
            ->where('is_active', true)
            ->orderBy('created_at', 'asc')
            ->get();

        return response()->json($service);
    }

    public function getServicesAdmin (Request $request) {
        $serviceName = $request->query('name');

        $service = Service::query()
            ->select(
                'id',
                'name',
                'slug',
                'base_price',
                'created_at',
                'is_active'
            )
            ->when($serviceName, function ($query) use ($serviceName) {
                $query->where('name', 'ILIKE', "%{$serviceName}%");
            })
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($service);
    }


    public function show (string $slug) {
        // retrieve a service base on id

        if (!$slug) {
            return response()->json([
                'message' => 'invalid id',
            ]);
        }

        $service = DB::table('services')
            ->select(
                'id',
                'thumbnail_url',
                'name',
                'description',
                'base_price',
                'file_requirements',
                'configuration',
                'is_active',
                'created_at',
                'updated_at'
            )
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json($service);
    }


    public function getNames () {
        $service = Service::query()
            ->select('id', 'name', 'slug')
            ->get();

        return response()->json($service);
    }


    public function getClientService (String $slug) {

        $service = Service::query() 
            ->select(
                'id', 
                'name',
                'description',
                'file_requirements'
            )
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json($service);
    }


    public function getConfigurations () {
        $service = Service::query()
            ->select('id', 'configuration', 'slug')
            ->get();
        return response()->json($service);
    }


    public function getConfiguration (String $slug) {
        $service = Service::query()
            ->select(
                'id',
                'name',
                'configuration',
                'slug'  
            )
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json($service);
    }


    public function store(Request $request) {

        $request->merge([
            'file_requirements' => json_decode(
                $request->input('file_requirements', ''),
                true
            ),
            'configuration' => json_decode(
                $request->input('configuration', ''),
                true
            ),
        ]);

        $validated = $request->validate([
            'name' => ['required', 'string'],
            'description' => ['required', 'string', 'max:5000'],
            'base_price' => ['required', 'numeric', 'decimal:0,2'],
            'file_requirements' => ['required', 'array'],
            'thumbnail_file' => [
                'nullable',
                'file',
                'mimes:png,jpeg,jpg',
                'max:20480'
            ],
            'configuration' => ['required', 'array'],
            'slug' => ['required', 'string'],
        ]);

        $check_exist = Service::query()
            ->where('name', $validated['name'])
            ->exists();

        if ($check_exist) {
            return response()->json([
                'message' => 'duplicate service'
            ], 409);
        }

        $path = null;

        try {
            $service = DB::transaction(function () use ($validated, &$path) {

                if (!empty($validated['thumbnail_file'])) {
                    $path = $validated['thumbnail_file']->store(
                        'service/thumbnail',
                        'r2'
                    );

                    if (!$path) {
                        throw new \RuntimeException('Thumbnail upload failed.');
                    }
                }

                return Service::create([
                    'name' => $validated['name'],
                    'description' => $validated['description'],
                    'base_price' => $validated['base_price'],
                    'file_requirements' => $validated['file_requirements'],
                    'thumbnail_url' => $path,
                    'configuration' => $validated['configuration'],
                    'slug' => $validated['slug']
                ]);

            });

            return response()->json([
                'message' => 'new service created successfully',
                'service' => $service,
            ]);

        } catch (\Throwable $e) {

            // Remove uploaded image if database operation fails
            if ($path) {
                Storage::disk('r2')->delete($path);
            }

            report($e);

            return response()->json([
                'message' => 'Failed to create service.'
            ], 500);
        }
    }


    public function update (Request $request, String $id) {
        $service = DB::table('services')
            ->where('id', $id)
            ->firstOrFail();

        foreach (['file_requirements', 'configuration'] as $field) {
            if ($request->has($field)) {
                $request->merge([
                    $field => json_decode(
                        $request->input($field),
                        true
                    ),
                ]);
            }
        }

        $validatedThumbnail = $request->validate([
            'thumbnail_file' => [
                'sometimes',
                'file',
                'mimes:png,jpeg,jpg',
                'max:20480'
            ],
        ]);

        $validated = $request->validate([
            'name' => ['sometimes', 'string'],
            'description' => ['sometimes', 'string', 'max:5000'],
            'base_price' => ['sometimes', 'numeric', 'decimal:0,2', 'min:0'],
            'file_requirements' => ['sometimes', 'array'],
            'thumbnail_url' => ['sometimes', 'string'],
            'configuration' => ['sometimes', 'array'],
            'is_active' => ['sometimes', 'boolean']
        ]);

        $disk = Storage::disk('r2');
        $oldThumbnailPath = $service->thumbnail_url;
        $newThumbnailPath = null;

        $thumbnail_file = $request->file('thumbnail_file');

        if ($thumbnail_file) {
            $newThumbnailPath = $thumbnail_file->store('service/thumbnail', 'r2');

            if (!$newThumbnailPath) {
                return response()->json([
                    'message' => 'failed to upload thumbnail'
                ], 500);
            }

            $validated['thumbnail_url'] = $newThumbnailPath;
        }

        if (array_key_exists('name', $validated)) {
            $validated['slug'] = strtolower(
                str_replace(' ', '_', trim($validated['name']))
            );
        }
        
        DB::table('services')
            ->where('id', $id)
            ->update($validated);

        if ($newThumbnailPath && $oldThumbnailPath) {
            $disk->delete($oldThumbnailPath);
        }

        return response()->json([
            'message' => 'service updated successfully',
            'service' => $service
        ]);
    }

    public function destroy (String $id) {

        $validator = Validator::make(
            ['id' => $id],
            [
                'id' => ['required', 'uuid', 'exists:services,id'],
            ]
        );

        if ($validator->fails()) {
            return reponse()->json([
                'message'=>'invalid id',
                'errors' => $validator->errors(),
            ], 422);
        }

        $thumbnail = DB::table('services')
            ->select('thumbnail_url')
            ->where('id', $id)
            ->firstOrFail();

        $disk = Storage::disk('r2');
        $disk->delete($thumbnail->thumbnail_url);

        DB::table('services')
            ->where('id', $id)
            ->delete();

        return response()->json([
            'message' => 'delete service success',
        ]);
    }

}
