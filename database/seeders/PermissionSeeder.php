<?php

namespace Database\Seeders;

use App\Models\Permission;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            'manage_users', 'manage_products', 'manage_categories', 'manage_brands',
            'manage_orders', 'manage_coupons', 'manage_reviews', 'manage_settings',
            'manage_shipping', 'manage_taxes', 'view_dashboard', 'manage_banners',
            'manage_sliders',
        ];

        foreach ($permissions as $permission) {
            Permission::create([
                'name' => ucfirst(str_replace('_', ' ', $permission)),
                'slug' => $permission,
                'description' => 'Permission to ' . $permission,
            ]);
        }
    }
}
