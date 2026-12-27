<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;


class UserController extends Controller
{
    //
    public function update (Request $request) {

        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:255'],
            'email' => [
                'sometimes', 
                'required',
                'email', 
                'max:255', 
                Rule::unique('users', 'email')->ignore(auth()->id())
            ],
            'profile_image' => [
                'sometimes',
                'file',
                'mimes:png,jpeg,jpg',
                'max:20480'
            ],
        ]);

        $profile_url = null;

        try {
            $user = auth()->user();
            $oldProfileUrl = $user->profile_url;

            if (!empty($validated['profile_image'])) {
                $profile_url = $validated['profile_image']->store(
                    'user/profile_picture',
                    'r2'
                );

                if (!$profile_url) {
                    throw new \RuntimeException('Profile image upload failed.');
                }
            }

            $user->update([
                'name' => $validated['name'] ?? $user->name,
                'email' => $validated['email'] ?? $user->email,
                'profile_url' => $profile_url ?? $user->profile_url
            ]);

            if ($profile_url && $oldProfileUrl) {
                Storage::disk('r2')->delete($oldProfileUrl);
            }

            return response()->json([
                'message' => 'Profile updated successfully',
                'user' => $user
            ]);

        } catch (\Throwable $e) {
            if ($profile_url) {
                Storage::disk('r2')->delete($profile_url);
            }

            report($e);

            return response()->json([
                'message' => 'Failed to update profile.'
            ], 500);
        }
    }

}
