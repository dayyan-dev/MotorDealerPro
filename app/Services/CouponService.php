<?php

namespace App\Services;

use App\Models\Coupon;
use App\Models\Order;
use App\Models\User;
use Carbon\Carbon;

class CouponService
{
    public function validate(string $code, float $orderAmount, ?User $user = null): array
    {
        $coupon = Coupon::where('code', strtoupper($code))->first();

        if (!$coupon) {
            throw new \Exception('Invalid coupon code.');
        }

        if (!$coupon->isActive()) {
            throw new \Exception('This coupon is not active.');
        }

        if ($coupon->min_order_amount && $orderAmount < (float) $coupon->min_order_amount) {
            throw new \Exception('Minimum order amount is ' . $coupon->min_order_amount);
        }

        if ($coupon->usage_limit && $coupon->used_count >= $coupon->usage_limit) {
            throw new \Exception('Usage limit reached.');
        }

        if ($user && $coupon->usage_limit_per_user) {
            $userUsage = Order::where('user_id', $user->id)
                ->where('coupon_id', $coupon->id)
                ->count();

            if ($userUsage >= $coupon->usage_limit_per_user) {
                throw new \Exception('You have reached the usage limit for this coupon.');
            }
        }

        $discountAmount = $this->calculateDiscount($coupon, $orderAmount);

        return [
            'valid' => true,
            'coupon' => $coupon,
            'discount_amount' => $discountAmount,
        ];
    }

    public function apply(string $code, float $orderAmount, ?User $user = null, array $orderData = []): array
    {
        $validation = $this->validate($code, $orderAmount, $user);

        $coupon = $validation['coupon'];

        $coupon->used_count++;
        $coupon->save();

        return [
            'valid' => true,
            'coupon' => $coupon,
            'discount_amount' => $validation['discount_amount'],
            'new_total' => max(0, $orderAmount - $validation['discount_amount']),
        ];
    }

    private function calculateDiscount(Coupon $coupon, float $orderAmount): float
    {
        if ($coupon->type === 'percentage') {
            $discount = ($orderAmount * (float) $coupon->value) / 100;
        } else {
            $discount = (float) $coupon->value;
        }

        if ($coupon->max_discount_amount) {
            $discount = min($discount, (float) $coupon->max_discount_amount);
        }

        return round($discount, 2);
    }
}
