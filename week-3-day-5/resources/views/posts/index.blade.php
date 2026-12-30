
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog Dashboard</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            background: #f5f3fa;
            color: #29243b;
            padding: 40px 7%;
        }

        header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 35px;
            flex-wrap: wrap;
            gap: 15px;
        }

        h1 {
            font-size: 30px;
            color: #514276;
        }

        .subtitle {
            color: #777;
            margin-top: 8px;
        }

        .btn {
            display: inline-block;
            padding: 11px 18px;
            background: #7055a5;
            color: white;
            text-decoration: none;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
        }

        .btn:hover {
            background: #594183;
        }

        .delete {
            background: #dc5b69;
        }

        .delete:hover {
            background: #b83f50;
        }

        .success {
            background: #d9f5e5;
            color: #216b42;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
        }

        .post-card {
            background: white;
            padding: 25px;
            border-radius: 12px;
            margin-bottom: 20px;
            box-shadow: 0 3px 12px rgba(0,0,0,0.04);
        }

        .post-card h2 {
            color: #514276;
            margin-bottom: 10px;
        }

        .author {
            color: #8a79a8;
            margin-bottom: 15px;
        }

        .content {
            line-height: 1.7;
            margin-bottom: 20px;
            color: #555;
            overflow-wrap: anywhere;
        }

        .actions {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }

        .empty {
            background: white;
            text-align: center;
            padding: 45px;
            border-radius: 12px;
            color: #777;
        }

        .pagination {
            margin-top: 25px;
        }

        @media(max-width: 600px) {
            body {
                padding: 25px 5%;
            }

            header {
                align-items: flex-start;
            }
        }
    </style>
</head>

<body>

<header>
    <div>
        <h1>My Blog Dashboard</h1>
        <p class="subtitle">Manage your blog posts in one place.</p>
    </div>

    <a href="{{ route('posts.create') }}" class="btn">
        + Create New Post
    </a>
</header>

@if(session('success'))
    <div class="success">
        {{ session('success') }}
    </div>
@endif

@if($posts->count())

    @foreach($posts as $post)

        <div class="post-card">

            <h2>{{ $post->title }}</h2>

            <p class="author">
                By {{ $post->author }}
            </p>

            <p class="content">
                {{ $post->content }}
            </p>

            <div class="actions">

                <a href="{{ route('posts.edit', $post->id) }}"
                   class="btn">
                    Edit
                </a>

                <form action="{{ route('posts.destroy', $post->id) }}"
                      method="POST">

                    @csrf
                    @method('DELETE')

                    <button type="submit"
                            class="btn delete"
                            onclick="return confirm('Are you sure you want to delete this post?')">
                        Delete
                    </button>

                </form>

            </div>

        </div>

    @endforeach

    <div class="pagination">
        {{ $posts->links() }}
    </div>

@else

    <div class="empty">
        <h2>No blog posts yet!</h2>
        <p>Create your first post to get started.</p>
    </div>

@endif

</body>
</html>
