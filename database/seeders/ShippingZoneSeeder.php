<?php

namespace Database\Seeders;

use App\Models\ShippingZone;
use Illuminate\Database\Seeder;

class ShippingZoneSeeder extends Seeder
{
    public function run(): void
    {
        $zones = [
            ['name' => 'Domestic', 'description' => 'Shipping within the country', 'status' => 1],
            ['name' => 'International', 'description' => 'Shipping outside the country', 'status' => 1],
            ['name' => 'Express', 'description' => 'Next-day delivery service', 'status' => 1],
        ];

        foreach ($zones as $zone) {
            ShippingZone::create($zone);
        }
    }
}
