<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Review;
use App\Http\Resources\Admin\ReviewResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController
{
    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $query = Review::query()->with(['user', 'product']);

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        return \Illuminate\Http\Resources\Json\JsonResource::collection($query->paginate());
    }

    public function show(int $id): ReviewResource
    {
        return new ReviewResource(Review::with(['user', 'product'])->findOrFail($id));
    }

    public function update(Request $request, int $id): ReviewResource
    {
        $review = Review::with(['user', 'product'])->findOrFail($id);

        $data = $request->validate([
            'rating' => 'sometimes|integer|min:1|max:5',
            'title' => 'nullable|string|max:255',
            'comment' => 'nullable|string|max:2000',
            'status' => 'sometimes|in:0,1',
        ]);

        $review->update($data);

        return new ReviewResource($review->fresh());
    }

    public function destroy(int $id): JsonResponse
    {
        $review = Review::findOrFail($id);
        $review->delete();

        return response()->json(['message' => 'Review deleted successfully.']);
    }

    public function approve(int $id): JsonResponse
    {
        $review = Review::findOrFail($id);
        $review->update(['status' => 1]);

        return response()->json(['message' => 'Review approved successfully.']);
    }

    public function restore(int $id): JsonResponse
    {
        $review = Review::withTrashed()->findOrFail($id);
        $review->restore();

        return response()->json(['message' => 'Review restored successfully.']);
    }

    public function forceDelete(int $id): JsonResponse
    {
        $review = Review::withTrashed()->findOrFail($id);
        $review->forceDelete();

        return response()->json(['message' => 'Review permanently deleted.']);
    }
}
