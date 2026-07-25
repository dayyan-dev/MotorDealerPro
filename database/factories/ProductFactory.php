<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Brand;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        $categories = Category::all()->pluck('id')->toArray();
        $brands = Brand::all()->pluck('id')->toArray();

        return [
            'category_id' => fake()->randomElement($categories),
            'brand_id' => fake()->optional(0.85)->randomElement($brands),
            'name' => fake()->words(3, true),
            'slug' => fake()->unique()->slug(),
            'sku' => 'PROD-' . str_pad((string) fake()->unique()->numberBetween(1, 99999), 5, '0', STR_PAD_LEFT),
            'barcode' => fake()->optional()->ean13(),
            'description' => fake()->paragraphs(3, true),
            'short_description' => fake()->text(200),
            'price' => fake()->randomFloat(2, 10, 2000),
            'compare_price' => fake()->optional(0.3)->randomFloat(2, 10, 2500),
            'cost_price' => fake()->randomFloat(2, 5, 1500),
            'weight' => fake()->randomFloat(2, 0.1, 50),
            'dimensions' => fake()->optional()->randomElement([
                fake()->randomFloat(1) . 'x' . fake()->randomFloat(1) . 'x' . fake()->randomFloat(1),
                fake()->randomFloat(1) . ' x ' . fake()->randomFloat(1) . ' x ' . fake()->randomFloat(1),
            ]) ?? null,
            'status' => 1,
            'featured' => fake()->boolean(20),
            'best_seller' => fake()->boolean(15),
            'is_digital' => fake()->boolean(10),
            'stock_quantity' => fake()->numberBetween(0, 100),
            'low_stock_threshold' => 5,
            'track_stock' => true,
            'meta_title' => fake()->text(60),
            'meta_description' => fake()->text(160),
            'meta_keywords' => fake()->words(5, true),
        ];
    }
}
