
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Blog Post</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            background: #f5f3fa;
            padding: 40px 20px;
            color: #29243b;
        }

        .container {
            max-width: 650px;
            margin: auto;
            background: white;
            padding: 35px;
            border-radius: 14px;
        }

        h1 {
            color: #514276;
            margin-bottom: 25px;
        }

        label {
            display: block;
            font-weight: bold;
            margin-bottom: 8px;
        }

        input, textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 7px;
            margin-bottom: 7px;
            font-size: 15px;
        }

        textarea {
            min-height: 160px;
            resize: vertical;
        }

        .field {
            margin-bottom: 20px;
        }

        .error {
            color: #d9364f;
            font-size: 13px;
        }

        .btn {
            background: #7055a5;
            color: white;
            border: none;
            padding: 12px 20px;
            border-radius: 7px;
            cursor: pointer;
        }

        .back {
            display: inline-block;
            margin-top: 20px;
            color: #7055a5;
            text-decoration: none;
        }
    </style>
</head>

<body>

<div class="container">

    <h1>Edit Blog Post</h1>

    <form action="{{ route('posts.update', $post->id) }}"
          method="POST">

        @csrf
        @method('PUT')

        <div class="field">
            <label>Post Title</label>

            <input type="text"
                   name="title"
                   value="{{ old('title', $post->title) }}">

            @error('title')
                <p class="error">{{ $message }}</p>
            @enderror
        </div>

        <div class="field">
            <label>Author Name</label>

            <input type="text"
                   name="author"
                   value="{{ old('author', $post->author) }}">

            @error('author')
                <p class="error">{{ $message }}</p>
            @enderror
        </div>

        <div class="field">
            <label>Post Content</label>

            <textarea name="content">{{ old('content', $post->content) }}</textarea>

            @error('content')
                <p class="error">{{ $message }}</p>
            @enderror
        </div>

        <button type="submit" class="btn">
            Update Post
        </button>

    </form>

    <a href="{{ route('posts.index') }}" class="back">
        ← Back to Dashboard
    </a>

</div>

</body>
</html>
