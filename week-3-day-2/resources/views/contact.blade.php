@extends('layouts.app')

@section('title', 'Contact')

@section('content')

<h1>Contact Us</h1>

@if(session('success'))
    <p style="color: green;">
        {{ session('success') }}
    </p>
@endif

<form action="/contact" method="POST">

    @csrf

    <input type="text" name="name" placeholder="Your Name">
    @error('name')
        <p style="color:red">{{ $message }}</p>
    @enderror

    <input type="email" name="email" placeholder="Your Email">
    @error('email')
        <p style="color:red">{{ $message }}</p>
    @enderror

    <textarea name="message" placeholder="Your Message"></textarea>
    @error('message')
        <p style="color:red">{{ $message }}</p>
    @enderror

    <button type="submit">Submit</button>

</form>

@endsection