<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use App\Enums\NotificationType;

#[Fillable([
    'user_id',
    'type',
    'title',
    'message',
    'target_url',
    'is_read',
    'read_at'
])]
class Notification extends Model
{
    //
    protected $keyType = 'string';
    public $incrementing = false;


    protected function casts(): array {
        return [
            'read_at' => 'datetime:M d, Y h:i A',
            'created_at' => 'datetime:M d, Y h:i A',
            'type' => NotificationType::class
        ];
    }
}
