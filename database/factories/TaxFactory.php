<?php

namespace Database\Factories;

use App\Models\Tax;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Tax>
 */
class TaxFactory extends Factory
{
    protected $model = Tax::class;

    public function definition(): array
    {
        return [
            'name' => fake()->randomElement(['VAT', 'Sales Tax', 'GST', 'Service Tax']) . ' ' . fake()->randomFloat(2, 0, 20) . '%',
            'rate' => fake()->randomFloat(2, 0, 20),
            'type' => 'percentage',
            'country' => fake()->optional()->countryCode(),
            'state' => fake()->optional()->state(),
            'postal_code' => fake()->optional()->postcode(),
            'status' => 1,
        ];
    }
}
