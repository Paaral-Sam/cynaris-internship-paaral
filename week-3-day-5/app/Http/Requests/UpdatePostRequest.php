<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $postId = $this->route('post')->id;

        return [
            'title' => [
                'required',
                'min:3',
                'max:255',
                Rule::unique('posts', 'title')->ignore($postId),
            ],
            'author' => 'required|min:3|max:100',
            'content' => 'required|min:10',
        ];
    }
}
