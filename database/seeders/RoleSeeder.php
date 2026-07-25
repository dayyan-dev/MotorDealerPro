<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        Role::create(['name' => 'Super Admin', 'slug' => 'admin', 'description' => 'Full system access']);
        Role::create(['name' => 'Customer', 'slug' => 'customer', 'description' => 'Standard customer access']);
    }
}
