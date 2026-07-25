<?php

namespace Database\Seeders;

use App\Models\Slider;
use Illuminate\Database\Seeder;

class SliderSeeder extends Seeder
{
    public function run(): void
    {
        $sliders = [
            [
                'title' => 'Shop the Latest',
                'subtitle' => 'Discover trending products every week',
                'image' => 'https://placehold.co/1200x500/6c5ce7/ffffff?text=Shop+the+Latest',
                'link' => '/latest',
                'button_text' => 'Shop Now',
                'position' => 'home',
                'status' => 1,
                'sort_order' => 1,
            ],
            [
                'title' => 'Premium Collection',
                'subtitle' => 'Curated picks for you',
                'image' => 'https://placehold.co/1200x500/a29bfe/ffffff?text=Premium+Collection',
                'link' => '/premium',
                'button_text' => 'Explore',
                'position' => 'home',
                'status' => 1,
                'sort_order' => 2,
            ],
            [
                'title' => 'Up to 50% Off',
                'subtitle' => 'Grab the best deals today',
                'image' => 'https://placehold.co/1200x500/fd79a8/ffffff?text=Up+to+50%25+Off',
                'link' => '/deals',
                'button_text' => 'Deals',
                'position' => 'home',
                'status' => 1,
                'sort_order' => 3,
            ],
        ];

        foreach ($sliders as $slider) {
            Slider::create($slider);
        }
    }
}
