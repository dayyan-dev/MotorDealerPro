<?php

namespace App\Http\Controllers\Api\Customer;

use App\Services\WishlistService;
use App\Http\Resources\WishlistCollection;
use App\Http\Resources\WishlistResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WishlistController
{
    public function __construct(protected WishlistService $wishlistService) {}

    public function index(Request $request): WishlistCollection
    {
        return new WishlistCollection($this->wishlistService->getList($request->user()));
    }

    public function store(Request $request): WishlistResource
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
        ]);

        $wishlist = $this->wishlistService->add((int) $request->input('product_id'), $request->user());

        return new WishlistResource($wishlist);
    }

    public function destroy(int $id, Request $request): JsonResponse
    {
        $this->wishlistService->remove($id, $request->user());

        return response()->json([
            'message' => 'Removed from wishlist.',
        ]);
    }
}
