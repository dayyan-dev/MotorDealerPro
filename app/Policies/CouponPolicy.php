<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\Response;

class CouponPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, $coupon): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->hasPermission('coupon_create') || $user->isAdmin();
    }

    public function update(User $user, $coupon): bool
    {
        return $user->hasPermission('coupon_update') || $user->isAdmin();
    }

    public function delete(User $user, $coupon): bool
    {
        return $user->hasPermission('coupon_delete') || $user->isAdmin();
    }

    public function restore(User $user, $coupon): bool
    {
        return $user->hasPermission('coupon_restore') || $user->isAdmin();
    }

    public function forceDelete(User $user, $coupon): bool
    {
        return $user->hasPermission('coupon_force_delete') || $user->isAdmin();
    }
}
