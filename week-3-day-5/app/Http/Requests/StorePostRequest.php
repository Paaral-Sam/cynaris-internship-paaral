<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'required|min:3|max:255|unique:posts,title',
            'author' => 'required|min:3|max:100',
            'content' => 'required|min:10',
        ];
    }
}
