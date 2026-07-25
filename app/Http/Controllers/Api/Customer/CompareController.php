<?php

namespace App\Http\Controllers\Api\Customer;

use App\Services\CompareService;
use App\Http\Resources\CompareCollection;
use App\Http\Resources\CompareResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CompareController
{
    public function __construct(protected CompareService $compareService) {}

    public function index(Request $request): CompareCollection
    {
        return new CompareCollection($this->compareService->getList($request->user()));
    }

    public function store(Request $request): CompareResource
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
        ]);

        $compare = $this->compareService->add((int) $request->input('product_id'), $request->user());

        return new CompareResource($compare);
    }

    public function destroy(int $id, Request $request): JsonResponse
    {
        $this->compareService->remove($id, $request->user());

        return response()->json([
            'message' => 'Removed from compare list.',
        ]);
    }

    public function clear(Request $request): JsonResponse
    {
        $this->compareService->clear($request->user());

        return response()->json([
            'message' => 'Compare list cleared.',
        ]);
    }
}
