<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class BrandRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $brandId = $this->route('brand');
        $isUpdate = $this->isMethod('PUT') || $this->isMethod('PATCH');

        $rules = [
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:brands,slug,' . $brandId,
            'logo' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120',
            'description' => 'nullable|string|max:5000',
        ];

        if ($isUpdate) {
            $rules = array_map(fn ($r) => str_replace('required|', 'sometimes|', $r), $rules);
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Brand name is required.',
            'slug.required' => 'Slug is required.',
            'slug.unique' => 'Slug has already been taken.',
            'logo.image' => 'The file must be an image.',
        ];
    }
}
