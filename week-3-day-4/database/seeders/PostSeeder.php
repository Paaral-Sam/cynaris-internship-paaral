<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Post;
use App\Models\Comment;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        Post::factory(20)->create()->each(function ($post) {
            Comment::factory(2)->create([
                'post_id' => $post->id
            ]);
        });
    }
}
