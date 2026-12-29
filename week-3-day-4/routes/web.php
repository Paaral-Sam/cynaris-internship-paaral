<?php

use Illuminate\Support\Facades\Route;
use App\Models\Post;

Route::get('/', function () {
    return response()->json([
        'message' => 'Welcome to Laravel!',
        'status' => 'Working successfully'
    ]);
});

Route::get('/posts', function () {
    return response()->json(Post::all());
});

Route::get('/posts/filter', function () {
    return response()->json(
        Post::where('id', '>', 5)->get()
    );
});

Route::get('/posts/sorted', function () {
    return response()->json(
        Post::orderBy('created_at', 'desc')->get()
    );
});

Route::get('/posts/comments', function () {
    return response()->json(
        Post::with('comments')->get()
    );
});

Route::get('/test', function () {
    return response()->json([
        'message' => 'Laravel is working!'
    ]);
});
