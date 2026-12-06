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


    public function markAsReadNotificaiton (String $id) {
        $userId = auth()->id();

        $notification = DB::update("
            UPDATE notifications
                SET is_read = ?,
                read_at = ?
            WHERE user_id = ? AND id = ?
        ", [
            true, now(), $userId, $id
        ]);

        return response()->json([
            'message' => 'marked as read success',
            $notification
        ]);
    }


    public function deleteNotification (String $id) {
        $userId = auth()->id();

        $deleted = DB::delete("
            DELETE FROM notifications
            WHERE user_id = ?
                AND id = ?
        ", [ $userId, $id ]);

        return response()->json([
            'message' => 'notification deleted',
            $deleted
        ]);
    }
}
