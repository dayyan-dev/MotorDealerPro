<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class BannerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $bannerId = $this->route('banner');

        return [
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:500',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120',
            'link' => 'nullable|url|max:2048',
            'button_text' => 'nullable|string|max:255',
            'position' => 'nullable|in:hero,sidebar,footer,top',
            'status' => 'required|in:0,1',
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Banner title is required.',
            'status.required' => 'Status is required.',
            'image.image' => 'The file must be an image.',
            'link.url' => 'Link must be a valid URL.',
        ];
    }
}
