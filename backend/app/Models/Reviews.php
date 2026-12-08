<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'service_name',
    'user_id',
    'order_id',
    'is_anonymous',
    'message',
    'rating'
])]

class Reviews extends Model
{
    //
    protected $keyType = 'string';
    public $incrementing = false; 

    protected function casts(): array {
        return [
            'is_anonymous' => 'boolean',
            'created_at' => 'datetime:M d, Y h:i A',
            'updated_at' => 'datetime:M d, Y h:i A'
        ];
    } 
}
