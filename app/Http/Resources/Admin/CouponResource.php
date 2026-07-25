<?php

namespace App\Http\Resources\Admin;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CouponResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'code' => $this->code,
            'type' => $this->type,
            'value' => number_format((float) $this->value, 2),
            'min_order_amount' => $this->min_order_amount ? number_format((float) $this->min_order_amount, 2) : null,
            'max_discount_amount' => $this->max_discount_amount ? number_format((float) $this->max_discount_amount, 2) : null,
            'usage_limit' => $this->usage_limit,
            'used_count' => $this->used_count,
            'usage_limit_per_user' => $this->usage_limit_per_user,
            'starts_at' => $this->starts_at?->toIso8601String(),
            'expires_at' => $this->expires_at?->toIso8601String(),
            'status' => (bool) $this->status,
            'is_valid' => $this->isActive(),
            'usage_percentage' => $this->usage_limit ? round(($this->used_count / $this->usage_limit) * 100, 2) : null,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
            'deleted_at' => $this->deleted_at?->toIso8601String(),
        ];
    }
}
