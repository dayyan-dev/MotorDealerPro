<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\Response;

class ReviewPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, $review): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, $review): bool
    {
        return $review->user_id === $user->id || $user->isAdmin();
    }

    public function delete(User $user, $review): bool
    {
        return $review->user_id === $user->id || $user->isAdmin();
    }

    public function restore(User $user, $review): bool
    {
        return $user->hasPermission('review_restore') || $user->isAdmin();
    }

    public function forceDelete(User $user, $review): bool
    {
        return $user->hasPermission('review_force_delete') || $user->isAdmin();
    }
}
