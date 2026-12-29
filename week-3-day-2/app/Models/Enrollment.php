<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enrollment extends Model
{
    protected $fillable = [
        'student_id',
        'course_name'
    ];

    public function student()
    {
        return $this->belongsTo(Student::class);
    }
}