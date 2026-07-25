<?php

namespace Database\Factories;

use App\Models\Coupon;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Coupon>
 */
class CouponFactory extends Factory
{
    protected $model = Coupon::class;

    public function definition(): array
    {
        $type = fake()->randomElement(['percentage', 'fixed']);

        return [
            'code' => strtoupper(fake()->unique()->lexify('??????')),
            'type' => $type,
            'value' => $type === 'percentage' ? fake()->randomFloat(2, 5, 50) : fake()->randomFloat(2, 5, 100),
            'min_order_amount' => fake()->optional(0.5)->randomFloat(2, 20, 200),
            'max_discount_amount' => null,
            'usage_limit' => fake()->optional(0.5)->numberBetween(50, 500),
            'used_count' => 0,
            'usage_limit_per_user' => fake()->optional()->numberBetween(1, 5),
            'starts_at' => fake()->optional(0.3)->dateTimeBetween('-1 month', 'now'),
            'expires_at' => fake()->optional()->dateTimeBetween('+1 week', '+2 months'),
            'status' => 1,
        ];
    }
}
