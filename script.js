// 1. Arrow function
const greet = (name) => `Hello, ${name}!`;

// 2. Default parameters
const introduce = (name = "Guest") => `Welcome, ${name}!`;

// 3. Addition
const add = (a, b) => a + b;

// 4. Multiplication
const multiply = (a, b) => a * b;

// 5. Rest operator
const sum = (...numbers) => {
  return numbers.reduce((total, num) => total + num, 0);
};

// 6. Spread operator
const mergeArrays = (arr1, arr2) => [...arr1, ...arr2];

// 7. Find maximum
const findMax = (...numbers) => Math.max(...numbers);

// 8. Square a number
const square = (num) => num * num;

// 9. Calculate average
const average = (...numbers) =>
  numbers.reduce((total, num) => total + num, 0) / numbers.length;

// 10. Destructure and display student details
const displayStudent = ({ name, marks }) => `${name} scored ${marks} marks`;

console.log(greet("Paaral"));
console.log(introduce());
console.log(add(10, 20));
console.log(multiply(5, 4));
console.log(sum(10, 20, 30, 40));
console.log(mergeArrays([1, 2], [3, 4]));
console.log(findMax(10, 50, 30));
console.log(square(5));
console.log(average(10, 20, 30));
console.log(displayStudent({ name: "Arun", marks: 90 }));

const getData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data fetched successfully!");
    }, 2000);
  });
};

// Using then() and catch()
getData()
  .then((result) => console.log(result))
  .catch((error) => console.log(error));

// Using async/await
const fetchData = async () => {
  try {
    const result = await getData();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};

fetchData();

const fetchBtn = document.getElementById("fetchBtn");
const userContainer = document.getElementById("userContainer");
const status = document.getElementById("status");

const fetchUsers = async () => {
  try {
    status.textContent = "Loading users...";
    userContainer.innerHTML = "";

    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await response.json();

    users.forEach((user) => {
      const card = document.createElement("div");
      card.className = "user-card";

      card.innerHTML = `
        <h3>${user.name}</h3>
        <p>Email: ${user.email}</p>
        <p>City: ${user.address.city}</p>
        <p>Company: ${user.company.name}</p>
      `;

      userContainer.appendChild(card);
    });

    status.textContent = "Users loaded successfully!";
  } catch (error) {
    status.textContent = "Something went wrong. Please try again.";
    console.error("Error:", error);
  }
};

fetchBtn.addEventListener("click", fetchUsers);
