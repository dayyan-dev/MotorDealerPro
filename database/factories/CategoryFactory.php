<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Category>
 */
class CategoryFactory extends Factory
{
    protected $model = Category::class;

    public function definition(): array
    {
        $name = fake()->unique()->word();
        $slug = fake()->unique()->slug();

        return [
            'parent_id' => null,
            'name' => ucfirst($name),
            'slug' => $slug,
            'image' => null,
            'icon' => null,
            'description' => fake()->sentence(),
            'status' => 1,
            'meta_title' => $name,
            'meta_description' => fake()->text(160),
            'meta_keywords' => fake()->words(5, true),
        ];
    }
}
