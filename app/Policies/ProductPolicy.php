<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\Response;

class ProductPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, $product): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->hasPermission('product_create') || $user->isAdmin();
    }

    public function update(User $user, $product): bool
    {
        return $user->hasPermission('product_update') || $user->isAdmin();
    }

    public function delete(User $user, $product): bool
    {
        return $user->hasPermission('product_delete') || $user->isAdmin();
    }

    public function restore(User $user, $product): bool
    {
        return $user->hasPermission('product_restore') || $user->isAdmin();
    }

    public function forceDelete(User $user, $product): bool
    {
        return $user->hasPermission('product_force_delete') || $user->isAdmin();
    }
}
