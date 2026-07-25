<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class CouponRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $couponId = $this->route('coupon');
        $isUpdate = $this->isMethod('PUT') || $this->isMethod('PATCH');

        $rules = [
            'code' => 'required|string|max:255|unique:coupons,code,' . $couponId,
            'type' => 'required|in:percentage,fixed',
            'value' => 'required|numeric|min:0',
            'min_order_amount' => 'nullable|numeric|min:0',
            'max_discount_amount' => 'nullable|numeric|min:0',
            'usage_limit' => 'nullable|integer|min:1',
            'usage_limit_per_user' => 'nullable|integer|min:1',
            'starts_at' => 'nullable|date',
            'expires_at' => 'nullable|date|after:starts_at',
            'status' => 'required|in:0,1',
        ];

        if ($isUpdate) {
            $rules = array_map(fn ($r) => str_replace('required|', 'sometimes|', $r), $rules);
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'code.required' => 'Coupon code is required.',
            'code.unique' => 'Coupon code has already been taken.',
            'type.required' => 'Type is required.',
            'type.in' => 'Type must be percentage or fixed.',
            'value.required' => 'Value is required.',
            'value.numeric' => 'Value must be a number.',
            'status.required' => 'Status is required.',
        ];
    }
}
