<?php

namespace Database\Factories;

use App\Models\Slider;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Slider>
 */
class SliderFactory extends Factory
{
    protected $model = Slider::class;

    public function definition(): array
    {
        return [
            'title' => fake()->words(4, true),
            'subtitle' => fake()->sentence(),
            'image' => fake()->imageUrl(1200, 500, 'fashion', true, 'slider'),
            'link' => fake()->url(),
            'button_text' => fake()->randomElement(['Shop Now', 'Explore', 'Deals', 'Learn More', 'View Collection']),
            'position' => 'hero',
            'status' => 1,
            'sort_order' => fake()->numberBetween(1, 10),
        ];
    }
}
