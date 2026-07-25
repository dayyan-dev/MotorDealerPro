<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\Response;

class OrderPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, $order): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $order->user_id === $user->id;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, $order): bool
    {
        return $user->hasPermission('order_update') || $user->isAdmin();
    }

    public function delete(User $user, $order): bool
    {
        return $user->hasPermission('order_delete') || $user->isAdmin();
    }

    public function restore(User $user, $order): bool
    {
        return $user->hasPermission('order_restore') || $user->isAdmin();
    }

    public function forceDelete(User $user, $order): bool
    {
        return $user->hasPermission('order_force_delete') || $user->isAdmin();
    }
}
