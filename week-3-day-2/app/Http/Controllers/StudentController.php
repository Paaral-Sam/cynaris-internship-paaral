<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class StudentController extends Controller
{
    public function index()
    {
        $students = [
            'Arun',
            'Priya',
            'Rahul',
            'Sneha',
            'Karthik'
        ];

        return view('students', compact('students'));
    }
}
