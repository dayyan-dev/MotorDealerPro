<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@ghatakshop.com',
            'password' => bcrypt('Admin@123'),
            'phone' => '+1234567890',
            'avatar' => null,
            'role' => 'admin',
            'status' => 1,
            'email_verified_at' => now(),
        ]);

        $customer = User::create([
            'name' => 'Customer User',
            'email' => 'customer@ghatakshop.com',
            'password' => bcrypt('Customer@123'),
            'phone' => '+1234567891',
            'avatar' => null,
            'role' => 'customer',
            'status' => 1,
            'email_verified_at' => now(),
        ]);
    }
}
