<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $parents = [
            ['name' => 'Electronics', 'slug' => 'electronics'],
            ['name' => 'Fashion', 'slug' => 'fashion'],
            ['name' => 'Home & Garden', 'slug' => 'home-garden'],
            ['name' => 'Sports', 'slug' => 'sports'],
            ['name' => 'Books', 'slug' => 'books'],
        ];

        $parentIds = [];
        foreach ($parents as $parent) {
            $parentIds[] = Category::create(array_merge($parent, [
                'image' => null,
                'icon' => null,
                'description' => fake()->sentence(),
                'status' => 1,
                'meta_title' => $parent['name'],
                'meta_description' => fake()->text(160),
                'meta_keywords' => fake()->words(5, true),
            ]))->id;
        }

        $children = [
            [$parentIds[0], ['Smartphones', 'smartphones'], ['Laptops', 'laptops'], ['Audio', 'audio'], ['Accessories', 'accessories']],
            [$parentIds[1], ['Men', 'men'], ['Women', 'women'], ['Kids', 'kids'], ['Shoes', 'shoes']],
            [$parentIds[2], ['Furniture', 'furniture'], ['Kitchen', 'kitchen'], ['Decor', 'decor'], ['Tools', 'tools']],
            [$parentIds[3], ['Fitness', 'fitness'], ['Outdoor', 'outdoor'], ['Team Sports', 'team-sports'], ['Accessories', 'sports-accessories']],
            [$parentIds[4], ['Fiction', 'fiction'], ['Non-Fiction', 'non-fiction'], ['Children', 'children'], ['Educational', 'educational']],
        ];

        foreach ($children as $group) {
            $parentId = $group[0];
            $cats = array_slice($group, 1);
            foreach ($cats as [$name, $slug]) {
                Category::create([
                    'parent_id' => $parentId,
                    'name' => $name,
                    'slug' => $slug,
                    'image' => null,
                    'icon' => null,
                    'description' => fake()->sentence(),
                    'status' => 1,
                    'meta_title' => $name,
                    'meta_description' => fake()->text(160),
                    'meta_keywords' => fake()->words(5, true),
                ]);
            }
        }
    }
}
