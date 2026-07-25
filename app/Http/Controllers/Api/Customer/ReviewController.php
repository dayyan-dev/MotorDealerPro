<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Requests\Customer\ReviewRequest;
use App\Models\Review;
use App\Http\Resources\ReviewCollection;
use App\Http\Resources\ReviewResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController
{
    public function index(Request $request): ReviewCollection
    {
        $reviews = Review::where('user_id', $request->user()->id)
            ->with('product')
            ->latest()
            ->paginate();

        return new ReviewCollection($reviews);
    }

    public function store(ReviewRequest $request): ReviewResource
    {
        $review = Review::create(array_merge(
            $request->validated(),
            ['user_id' => $request->user()->id]
        ));

        return new ReviewResource($review);
    }

    public function update(ReviewRequest $request, int $id): ReviewResource
    {
        $review = Review::where('user_id', $request->user()->id)->findOrFail($id);

        $review->update($request->validated());

        return new ReviewResource($review->fresh());
    }

    public function destroy(int $id, Request $request): JsonResponse
    {
        $review = Review::where('user_id', $request->user()->id)->findOrFail($id);

        $review->delete();

        return response()->json([
            'message' => 'Review deleted successfully.',
        ]);
    }
}
