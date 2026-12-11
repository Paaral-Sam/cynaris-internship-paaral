//TASK 1- convert es5 into es6+ javascript code
/*const name = "Paaral";
const age = 19;

const introduce = (name, age) => {
  return `Hi, I am ${name} and I am ${age} years old.`;
};

console.log(introduce(name, age));*/

//TASK 2- methods of array (filter,map,reduce)
/*const students = [
  { name: "Arun", marks: 85 },
  { name: "Priya", marks: 92 },
  { name: "Karthik", marks: 65 },
  { name: "Divya", marks: 78 },
  { name: "Rahul", marks: 45 },
];

//filters elements based on a condition.
const passedStudents = students.filter((student) => student.marks > 75);
console.log(passedStudents);

//maps elements into a new array.
const studentNames = students.map((student) => student.name);
console.log(studentNames);

//reduce and combining array elements into a single value like finding the total marks and average marks.
const totalMarks = students.reduce((total, student) => {
  return total + student.marks;
}, 0);
const average = totalMarks / students.length;
console.log("Total Marks:", totalMarks);
console.log("Average Marks:", average);*/

//TASK 3- object and array destructuring
/*const student = {
  name: "Arun",
  age: 20,
  department: "CSE",
};

const { name, age, department } = student;
console.log(name);
console.log(age);
console.log(department);

const languages = ["HTML", "CSS", "JavaScript", "React"];

const [first, second, third, fourth] = languages;

console.log(first);
console.log(second);
console.log(third);
console.log(fourth);*/

//TASK 4- Interactive Student Management
const input = document.getElementById("studentInput");
const addBtn = document.getElementById("addBtn");
const studentList = document.getElementById("studentList");

addBtn.addEventListener("click", function () {
  const studentName = input.value.trim();

  if (studentName === "") {
    alert("Please enter a student name");
    return;
  }

  // Create student list item
  const li = document.createElement("li");
  li.textContent = studentName;

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  // Delete student
  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(deleteBtn);
  studentList.appendChild(li);

  input.value = "";
});
