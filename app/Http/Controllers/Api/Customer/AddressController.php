<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Requests\Customer\AddressRequest;
use App\Services\AddressService;
use App\Http\Resources\AddressCollection;
use App\Http\Resources\AddressResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AddressController
{
    public function __construct(protected AddressService $addressService) {}

    public function index(Request $request): AddressCollection
    {
        return new AddressCollection($this->addressService->getList($request->user()));
    }

    public function store(AddressRequest $request): AddressResource
    {
        $address = $this->addressService->create($request->validated(), $request->user());

        return new AddressResource($address);
    }

    public function show(int $id, Request $request): AddressResource
    {
        $address = $this->addressService->findForUser($id, $request->user());

        return new AddressResource($address);
    }

    public function update(AddressRequest $request, int $id): AddressResource
    {
        $address = $this->addressService->findForUser($id, $request->user());

        $address = $this->addressService->update($address, $request->validated());

        return new AddressResource($address);
    }

    public function destroy(int $id, Request $request): JsonResponse
    {
        $address = $this->addressService->findForUser($id, $request->user());

        $this->addressService->delete($address);

        return response()->json([
            'message' => 'Address deleted successfully.',
        ]);
    }
}
