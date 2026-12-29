
<!DOCTYPE html>
<html>
<head>
    <title>Edit Student</title>
</head>
<body>
    <h1>Edit Student</h1>

    @if($errors->any())
        <ul style="color:red;">
            @foreach($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    @endif

    <form action="{{ route('students.update', $student) }}" method="POST">
        @csrf
        @method('PUT')

        <label>Name:</label><br>
        <input type="text" name="name"
               value="{{ old('name', $student->name) }}" required>
        <br><br>

        <label>Email:</label><br>
        <input type="email" name="email"
               value="{{ old('email', $student->email) }}" required>
        <br><br>

        <label>Course:</label><br>
        <input type="text" name="course"
               value="{{ old('course', $student->course) }}" required>
        <br><br>

        <button type="submit">Update Student</button>
    </form>

    <br>
    <a href="{{ route('students.index') }}">Back to Students</a>
</body>
</html>
