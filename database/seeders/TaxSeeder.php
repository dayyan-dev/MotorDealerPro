<?php

namespace Database\Seeders;

use App\Models\Tax;
use Illuminate\Database\Seeder;

class TaxSeeder extends Seeder
{
    public function run(): void
    {
        $taxes = [
            ['name' => 'VAT 10%', 'rate' => 10, 'type' => 'percentage'],
            ['name' => 'Sales Tax 5%', 'rate' => 5, 'type' => 'percentage'],
        ];

        foreach ($taxes as $tax) {
            Tax::create(array_merge($tax, [
                'country' => null,
                'state' => null,
                'postal_code' => null,
                'status' => 1,
            ]));
        }
    }
}
