<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

use App\Models\Notification;

use App\Enums\NotificationType;

class NotificationController extends Controller
{
    //
    public function getNotifications () {
        $userId = auth()->id();
        
        $notifications = Notification::query()
            ->where('user_id', $userId)
            ->orderBy('created_at', 'DESC')
            ->get();

        return response()->json($notifications);
    }
}
