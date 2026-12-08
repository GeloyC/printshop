<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

use App\Models\Reviews;

class ReviewController extends Controller
{
    //
    public function sendReview(Request $request) {
        
        $validated = $request->validate([
            'service_name' => ['required', 'string'],
            'user_id' => ['nullable', 'uuid'],
            'is_anonymous' => ['required', 'boolean'],
            'message' => ['nullable', 'sometimes', 'string', 'max:5000'],
            'rating' => ['required', 'integer']
        ]);

        $review = Reviews::create([
            'service_name' => $validated['service_name'],
            'user_id' => $validated['user_id'] ?? null,
            'is_anonymous' => $validated['is_anonymous'],
            'message' => $validated['message'] ?? null,
            'rating' => $validated['rating']
        ]);

        return response()->json([
            'message' => 'review sent successfully',
            $review
        ]);
    }
}
