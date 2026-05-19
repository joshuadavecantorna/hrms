<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class TaskController extends Controller
{
    private function taskRelations(): array
    {
        return [
            'users:id,name,email,role',
            'updates' => fn ($query) => $query
                ->with('user:id,name,email')
                ->latest(),
        ];
    }

    public function index(): JsonResponse
    {
        $tasks = Task::with($this->taskRelations())
            ->latest()
            ->get();

        return response()->json($tasks);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'user_ids' => ['required', 'array', 'min:1'],
            'user_ids.*' => ['integer', 'exists:users,id'],
        ]);

        $task = Task::create([
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'status' => 'pending',
        ]);

        $task->users()->sync($validated['user_ids']);
        $task->load($this->taskRelations());

        return response()->json($task, 201);
    }

    public function myTasks(Request $request, int $userId): JsonResponse
    {
        $authUser = $request->user();

        if ($authUser->id !== $userId && $authUser->role !== 'admin') {
            return response()->json(['message' => 'Forbidden.'], 403);
        }

        $user = User::findOrFail($userId);
        $tasks = $user->tasks()
            ->with($this->taskRelations())
            ->latest()
            ->get();

        return response()->json($tasks);
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', Rule::in(['pending', 'in_progress', 'completed'])],
        ]);

        $task = Task::with('users')->findOrFail($id);
        $authUser = $request->user();

        $isAssigned = $task->users->contains('id', $authUser->id);

        if (! $isAssigned && $authUser->role !== 'admin') {
            return response()->json(['message' => 'Forbidden.'], 403);
        }

        $task->update([
            'status' => $validated['status'],
        ]);

        $task->load($this->taskRelations());

        return response()->json($task);
    }

    public function storeUpdate(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $task = Task::with('users')->findOrFail($id);
        $authUser = $request->user();
        $isAssigned = $task->users->contains('id', $authUser->id);

        if (! $isAssigned && $authUser->role !== 'admin') {
            return response()->json(['message' => 'Forbidden.'], 403);
        }

        if ($task->status !== 'in_progress') {
            return response()->json(['message' => 'Updates can only be sent when task is in progress.'], 422);
        }

        $task->updates()->create([
            'user_id' => $authUser->id,
            'message' => $validated['message'],
        ]);

        $task->load($this->taskRelations());

        return response()->json($task);
    }
}
