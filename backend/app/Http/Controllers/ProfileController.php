<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class ProfileController extends Controller
{
    public function show(Request $request, int $id): JsonResponse
    {
        $authUser = $request->user();
        $user = User::findOrFail($id);

        if ($authUser->id !== $user->id && $authUser->role !== 'admin') {
            return response()->json(['message' => 'Forbidden.'], 403);
        }

        return response()->json($this->formatUser($user));
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $authUser = $request->user();
        $user = User::findOrFail($id);

        if ($authUser->id !== $user->id && $authUser->role !== 'admin') {
            return response()->json(['message' => 'Forbidden.'], 403);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'password' => ['nullable', 'string', 'min:8'],
            'profile_photo' => ['nullable', 'file', 'mimes:jpg,jpeg,png,gif,webp', 'max:5120'],
        ]);

        $user->name = $validated['name'];
        $user->email = $validated['email'];

        if (! empty($validated['password'])) {
            $user->password = Hash::make($validated['password']);
        }

        $user->save();

        if ($request->hasFile('profile_photo')) {
            $user->clearMediaCollection('avatar');
            $user->addMediaFromRequest('profile_photo')->toMediaCollection('avatar');
        }

        return response()->json($this->formatUser($user->refresh()));
    }

    private function formatUser(User $user): array
    {
        $role = $user->role;

        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $role,
            'avatar_url' => $user->getFirstMediaUrl('avatar'),
        ];
    }
}
