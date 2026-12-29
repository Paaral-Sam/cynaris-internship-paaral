<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title') | Laravel Basics</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            background: #f4f6f9;
            color: #333;
        }

        nav {
            background: #1e293b;
            padding: 18px;
        }

        nav a {
            color: white;
            text-decoration: none;
            margin-right: 25px;
        }

        main {
            padding: 40px;
            min-height: 65vh;
        }

        footer {
            text-align: center;
            padding: 20px;
            background: #1e293b;
            color: white;
        }

        input, textarea {
            display: block;
            width: 100%;
            max-width: 400px;
            padding: 10px;
            margin: 10px 0;
        }

        button {
            background: #2563eb;
            color: white;
            border: none;
            padding: 12px 20px;
            cursor: pointer;
        }
    </style>
</head>
<body>

    @include('includes.navbar')

    <main>
        @yield('content')
    </main>

    <footer>
        Laravel Basics | Week 3 Day 2
    </footer>

</body>
</html>