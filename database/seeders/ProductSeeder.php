<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Category;
use App\Models\Brand;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Category::all()->pluck('id')->toArray();
        $brands = Brand::all()->pluck('id')->toArray();

        $products = [
            ['name' => 'iPhone 15 Pro Max', 'category_id' => 'smartphones', 'brand_id' => 'apple', 'price' => 1199],
            ['name' => 'Samsung Galaxy S24 Ultra', 'category_id' => 'smartphones', 'brand_id' => 'samsung', 'price' => 1299],
            ['name' => 'MacBook Pro 16-inch', 'category_id' => 'laptops', 'brand_id' => 'apple', 'price' => 2499],
            ['name' => 'Dell XPS 15', 'category_id' => 'laptops', 'brand_id' => 'dell', 'price' => 1799],
            ['name' => 'HP Spectre x360', 'category_id' => 'laptops', 'brand_id' => 'hp', 'price' => 1649],
            ['name' => 'Sony WH-1000XM5', 'category_id' => 'audio', 'brand_id' => 'sony', 'price' => 348],
            ['name' => 'AirPods Pro 2', 'category_id' => 'audio', 'brand_id' => 'apple', 'price' => 249],
            ['name' => 'Samsung Galaxy Buds2 Pro', 'category_id' => 'audio', 'brand_id' => 'samsung', 'price' => 189],
            ['name' => 'Nike Air Max 270', 'category_id' => 'shoes', 'brand_id' => 'nike', 'price' => 150],
            ['name' => 'Nike Air Force 1', 'category_id' => 'shoes', 'brand_id' => 'nike', 'price' => 110],
            ['name' => 'Adidas Ultraboost 23', 'category_id' => 'shoes', 'brand_id' => 'adidas', 'price' => 190],
            ['name' => 'Adidas Stan Smith', 'category_id' => 'shoes', 'brand_id' => 'adidas', 'price' => 85],
            ['name' => 'LG OLED C3 65-inch', 'category_id' => 'furniture', 'brand_id' => 'lg', 'price' => 1796],
            ['name' => 'Dyson V15 Detect', 'category_id' => 'tools', 'brand_id' => 'dyson', 'price' => 749],
            ['name' => 'KitchenAid Stand Mixer', 'category_id' => 'kitchen', 'brand_id' => 'kitchenaid', 'price' => 449],
            ['name' => 'Sony PlayStation 5', 'category_id' => 'team-sports', 'brand_id' => 'sony', 'price' => 499],
            ['name' => 'Nike Dri-FIT T-Shirt', 'category_id' => 'men', 'brand_id' => 'nike', 'price' => 35],
            ['name' => 'Zara Classic Blazer', 'category_id' => 'women', 'brand_id' => 'zara', 'price' => 89],
            ['name' => 'H&M Kids Hoodie', 'category_id' => 'kids', 'brand_id' => 'h&m', 'price' => 25],
            ['name' => 'Samsung 55-inch 4K TV', 'category_id' => 'furniture', 'brand_id' => 'samsung', 'price' => 597],
            ['name' => 'Apple Watch Series 9', 'category_id' => 'accessories', 'brand_id' => 'apple', 'price' => 399],
            ['name' => 'LG Instawave Refrigerator', 'category_id' => 'kitchen', 'brand_id' => 'lg', 'price' => 1899],
            ['name' => 'Dyson Airwrap Complete', 'category_id' => 'accessories', 'brand_id' => 'dyson', 'price' => 599],
            ['name' => 'HP LaserJet Printer', 'category_id' => 'accessories', 'brand_id' => 'hp', 'price' => 199],
            ['name' => 'Nike Yoga Mat', 'category_id' => 'fitness', 'brand_id' => 'nike', 'price' => 45],
        ];

        foreach ($products as $index => $product) {
            $categoryId = Category::where('slug', $product['category_id'])->value('id');
            $brandId = Brand::where('slug', $product['brand_id'])->value('id');

            Product::factory()->create([
                'name' => $product['name'],
                'category_id' => $categoryId ?? fake()->randomElement($categories),
                'brand_id' => $brandId ?? fake()->randomElement($brands),
                'sku' => 'PROD-' . str_pad((string) ($index + 1), 5, '0', STR_PAD_LEFT),
                'price' => $product['price'],
                'short_description' => fake()->text(200),
                'description' => fake()->paragraphs(3, true),
                'featured' => fake()->boolean(30),
                'best_seller' => fake()->boolean(25),
                'stock_quantity' => fake()->numberBetween(0, 100),
                'status' => 1,
            ]);
        }
    }
}
