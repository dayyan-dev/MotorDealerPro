<?php

namespace App\Http\Resources\Admin;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'order_number' => $this->order_number,
            'user_id' => $this->user_id,
            'user' => \App\Http\Resources\UserResource::make($this->whenLoaded('user')),
            'coupon_id' => $this->coupon_id,
            'coupon' => \App\Http\Resources\CouponResource::make($this->whenLoaded('coupon')),
            'status' => $this->status,
            'payment_method' => $this->payment_method,
            'payment_status' => $this->payment_status,
            'subtotal' => number_format((float) $this->subtotal, 2),
            'tax_amount' => number_format((float) $this->tax_amount, 2),
            'shipping_amount' => number_format((float) $this->shipping_amount, 2),
            'discount_amount' => number_format((float) $this->discount_amount, 2),
            'total' => number_format((float) $this->total, 2),
            'currency' => $this->currency,
            'customer_name' => $this->customer_name,
            'customer_email' => $this->customer_email,
            'customer_phone' => $this->customer_phone,
            'shipping_address' => $this->shipping_address,
            'billing_address' => $this->billing_address,
            'notes' => $this->notes,
            'items' => \App\Http\Resources\OrderItemResource::collection($this->whenLoaded('items')),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
