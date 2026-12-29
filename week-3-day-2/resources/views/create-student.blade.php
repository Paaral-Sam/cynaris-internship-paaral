
@extends('layouts.app')

@section('title', 'Add Student')

@section('content')

    <h1>Add New Student</h1>

    <form action="/students" method="POST">

        @csrf

        <label>Name:</label>
        <input type="text" name="name" value="{{ old('name') }}">

        @error('name')
            <p style="color:red">{{ $message }}</p>
        @enderror

        <br><br>

        <label>Course:</label>
        <input type="text" name="course" value="{{ old('course') }}">

        @error('course')
            <p style="color:red">{{ $message }}</p>
        @enderror

        <br><br>

        <button type="submit">Add Student</button>

    </form>

@endsection
