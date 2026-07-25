<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\Response;

class CategoryPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, $category): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->hasPermission('category_create') || $user->isAdmin();
    }

    public function update(User $user, $category): bool
    {
        return $user->hasPermission('category_update') || $user->isAdmin();
    }

    public function delete(User $user, $category): bool
    {
        return $user->hasPermission('category_delete') || $user->isAdmin();
    }

    public function restore(User $user, $category): bool
    {
        return $user->hasPermission('category_restore') || $user->isAdmin();
    }

    public function forceDelete(User $user, $category): bool
    {
        return $user->hasPermission('category_force_delete') || $user->isAdmin();
    }
}
