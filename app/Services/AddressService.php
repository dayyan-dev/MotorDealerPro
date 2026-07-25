<?php

namespace App\Services;

use App\Models\Address;
use App\Models\User;

class AddressService
{
    public function create(array $data, User $user): Address
    {
        if ($data['is_default'] == 1) {
            Address::where('user_id', $user->id)->update(['is_default' => 0]);
        }

        return Address::create(array_merge($data, ['user_id' => $user->id]));
    }

    public function findForUser(int $id, User $user): Address
    {
        return Address::where('user_id', $user->id)->findOrFail($id);
    }

    public function update(Address $address, array $data): Address
    {
        if ($data['is_default'] == 1) {
            Address::where('user_id', $address->user_id)
                ->where('id', '!=', $address->id)
                ->update(['is_default' => 0]);
        }

        $address->update($data);

        return $address->fresh();
    }

    public function delete(Address $address): bool
    {
        return $address->delete();
    }

    public function getList(User $user)
    {
        return Address::where('user_id', $user->id)->get();
    }
}
