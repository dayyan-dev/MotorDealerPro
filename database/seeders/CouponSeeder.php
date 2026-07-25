<?php

namespace Database\Seeders;

use App\Models\Coupon;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class CouponSeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();

        $coupons = [
            [
                'code' => 'SAVE10',
                'type' => 'percentage',
                'value' => 10,
                'min_order_amount' => 50,
                'usage_limit' => 100,
                'starts_at' => $now->copy()->subDays(1),
                'expires_at' => $now->copy()->addDays(30),
                'status' => 1,
            ],
            [
                'code' => 'FLAT20',
                'type' => 'fixed',
                'value' => 20,
                'min_order_amount' => null,
                'usage_limit' => null,
                'starts_at' => null,
                'expires_at' => $now->copy()->addDays(7),
                'status' => 1,
            ],
            [
                'code' => 'WELCOME15',
                'type' => 'percentage',
                'value' => 15,
                'min_order_amount' => null,
                'usage_limit' => 100,
                'starts_at' => $now->copy()->subMonths(2),
                'expires_at' => $now->copy()->subMonths(1),
                'status' => 0,
            ],
            [
                'code' => 'FREESHIP',
                'type' => 'fixed',
                'value' => 0,
                'min_order_amount' => null,
                'usage_limit' => null,
                'starts_at' => null,
                'expires_at' => $now->copy()->addDays(14),
                'status' => 1,
            ],
        ];

        foreach ($coupons as $coupon) {
            Coupon::create(array_merge($coupon, [
                'max_discount_amount' => null,
                'used_count' => 0,
                'usage_limit_per_user' => null,
            ]));
        }
    }
}
