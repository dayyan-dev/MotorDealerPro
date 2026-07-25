<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use App\Notifications\ResetPasswordNotification;

class AuthService
{
    public function register(array $data): array
    {
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
            'phone' => $data['phone'],
            'role' => 'customer',
            'status' => 1,
        ]);

        $token = $user->createToken('ghatakshop-api-token');

        return [
            'user' => $user,
            'token' => $token->plainTextToken,
        ];
    }

    public function login(array $data): array
    {
        $user = User::where('email', $data['email'])->first();

        if (!$user || !Hash::check($data['password'], $user->password)) {
            throw new \Exception('Invalid credentials.');
        }

        if ($user->status !== 1) {
            throw new \Exception('Your account is disabled.');
        }

        $token = $user->createToken('ghatakshop-api-token');

        return [
            'user' => $user,
            'token' => $token->plainTextToken,
        ];
    }

    public function logout(): void
    {
        Auth::user()->currentAccessToken()->delete();
    }

    public function profile(): User
    {
        return Auth::user();
    }

    public function updateProfile(array $data): User
    {
        $user = Auth::user();
        $user->update($data);

        return $user;
    }

    public function changePassword(array $data): void
    {
        $user = Auth::user();

        if (!Hash::check($data['current_password'], $user->password)) {
            throw new \Exception('Current password is incorrect.');
        }

        $user->update([
            'password' => Hash::make($data['new_password']),
        ]);
    }

    public function forgotPassword(string $email): void
    {
        $user = User::where('email', $email)->first();

        if (!$user) {
            throw new \Exception('Email not found.');
        }

        $token = Str::random(60);

        cache()->put('password_reset:' . $token, $user->id, now()->addHours(2));

        $user->notify(new ResetPasswordNotification($token));
    }

    public function resetPassword(array $data): void
    {
        $userId = cache()->get('password_reset:' . $data['token']);

        if (!$userId) {
            throw new \Exception('Invalid or expired token.');
        }

        $user = User::findOrFail($userId);
        $user->update([
            'password' => Hash::make($data['password']),
        ]);

        cache()->forget('password_reset:' . $data['token']);
    }
}
