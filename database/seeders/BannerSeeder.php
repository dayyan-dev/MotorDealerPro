<?php

namespace Database\Seeders;

use App\Models\Banner;
use Illuminate\Database\Seeder;

class BannerSeeder extends Seeder
{
    public function run(): void
    {
        $banners = [
            [
                'title' => 'Summer Sale',
                'subtitle' => 'Up to 50% off on selected items',
                'image' => 'https://placehold.co/1200x400/ff6b6b/ffffff?text=Summer+Sale',
                'link' => '/sale',
                'position' => 'hero',
                'status' => 1,
                'sort_order' => 1,
            ],
            [
                'title' => 'New Arrivals',
                'subtitle' => 'Check out the latest products',
                'image' => 'https://placehold.co/1200x400/4ecdc4/ffffff?text=New+Arrivals',
                'link' => '/new-arrivals',
                'position' => 'hero',
                'status' => 1,
                'sort_order' => 2,
            ],
            [
                'title' => 'Free Shipping',
                'subtitle' => 'Free shipping on orders over $50',
                'image' => 'https://placehold.co/1200x400/45b7d1/ffffff?text=Free+Shipping',
                'link' => '/shipping',
                'position' => 'hero',
                'status' => 1,
                'sort_order' => 3,
            ],
            [
                'title' => 'VIP Members Club',
                'subtitle' => 'Join now for exclusive deals',
                'image' => 'https://placehold.co/1200x400/f9ca24/ffffff?text=VIP+Members+Club',
                'link' => '/vip',
                'position' => 'hero',
                'status' => 1,
                'sort_order' => 4,
            ],
        ];

        foreach ($banners as $banner) {
            Banner::create($banner);
        }
    }
}
