
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Create Blog Post</title>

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
            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
        }

        h1 {
            color: #514276;
            margin-bottom: 25px;
        }

        label {
            display: block;
            margin-bottom: 8px;
            font-weight: bold;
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
            margin-bottom: 8px;
        }

        .btn {
            background: #7055a5;
            color: white;
            border: none;
            padding: 12px 20px;
            border-radius: 7px;
            cursor: pointer;
            text-decoration: none;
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

    <h1>Create New Post</h1>

    <form action="{{ route('posts.store') }}" method="POST">

        @csrf

        <div class="field">
            <label>Post Title</label>

            <input type="text"
                   name="title"
                   value="{{ old('title') }}"
                   placeholder="Enter post title">

            @error('title')
                <p class="error">{{ $message }}</p>
            @enderror
        </div>

        <div class="field">
            <label>Author Name</label>

            <input type="text"
                   name="author"
                   value="{{ old('author') }}"
                   placeholder="Enter author name">

            @error('author')
                <p class="error">{{ $message }}</p>
            @enderror
        </div>

        <div class="field">
            <label>Post Content</label>

            <textarea name="content"
                      placeholder="Write your blog post...">{{ old('content') }}</textarea>

            @error('content')
                <p class="error">{{ $message }}</p>
            @enderror
        </div>

        <button type="submit" class="btn">
            Publish Post
        </button>

    </form>

    <a href="{{ route('posts.index') }}" class="back">
        ← Back to Dashboard
    </a>

</div>

</body>
</html>
