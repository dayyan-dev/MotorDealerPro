<?php

namespace Database\Factories;

use App\Models\Banner;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Banner>
 */
class BannerFactory extends Factory
{
    protected $model = Banner::class;

    public function definition(): array
    {
        return [
            'title' => fake()->words(3, true),
            'subtitle' => fake()->sentence(),
            'image' => fake()->imageUrl(1200, 400, 'business', true, 'banner'),
            'link' => fake()->url(),
            'position' => fake()->randomElement(['hero', 'top', 'sidebar']),
            'status' => 1,
            'sort_order' => fake()->numberBetween(1, 10),
        ];
    }
}
