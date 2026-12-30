const API = "/api";

let token = localStorage.getItem("api_token");
let editingId = null;

// Helper to make authenticated API requests

// Helper to make authenticated API requests
async function apiRequest(endpoint, method = "GET", data = null) {
    const headers = {
        Accept: "application/json",
        "Content-Type": "application/json",
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const options = {
        method,
        headers,
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(API + endpoint, options);

    // DELETE requests may return no content
    if (response.status === 204) {
        return null;
    }

    // Read response as text first
    const rawResponse = await response.text();

    console.log("API URL:", API + endpoint);
    console.log("Status:", response.status);
    console.log("Raw response:", rawResponse);

    // Detect empty response
    if (!rawResponse.trim()) {
        throw new Error(
            `Laravel returned an empty response (HTTP ${response.status}).`,
        );
    }

    // Safely parse JSON
    let result;

    try {
        result = JSON.parse(rawResponse);
    } catch (error) {
        throw new Error(
            `Server did not return valid JSON. HTTP ${response.status}. Check Laravel logs.`,
        );
    }

    // Handle API errors
    if (!response.ok) {
        throw new Error(
            result.message || JSON.stringify(result.errors || result),
        );
    }

    return result;
}

// Register
async function register() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const result = await apiRequest("/register", "POST", {
            name,
            email,
            password,
        });

        token = result.token;
        localStorage.setItem("api_token", token);

        showDashboard();
    } catch (error) {
        document.getElementById("authMessage").textContent = error.message;
    }
}

// Login
async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const result = await apiRequest("/login", "POST", {
            email,
            password,
        });

        token = result.token;
        localStorage.setItem("api_token", token);

        showDashboard();
    } catch (error) {
        document.getElementById("authMessage").textContent = error.message;
    }
}

// Show dashboard
async function showDashboard() {
    document.getElementById("authSection").hidden = true;
    document.getElementById("studentSection").hidden = false;

    await getStudents();
}

// Load all students
async function getStudents() {
    try {
        const result = await apiRequest("/students");

        displayStudents(result.data);
    } catch (error) {
        document.getElementById("studentMessage").textContent = error.message;
    }
}

// Display students
function displayStudents(students) {
    const list = document.getElementById("studentList");

    list.innerHTML = "";

    if (students.length === 0) {
        list.textContent = "No students found.";
        return;
    }

    students.forEach((student) => {
        const card = document.createElement("div");
        card.className = "student";

        const heading = document.createElement("h4");
        heading.textContent = student.name;

        const details = document.createElement("p");
        details.textContent = `${student.email} | ${student.course} | Age: ${student.age}`;

        const actions = document.createElement("div");
        actions.className = "student-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(student);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "danger";
        deleteButton.onclick = () => deleteStudent(student.id);

        actions.append(editButton, deleteButton);
        card.append(heading, details, actions);
        list.appendChild(card);
    });
}

// Add or update student
document
    .getElementById("studentForm")
    .addEventListener("submit", async function (event) {
        event.preventDefault();

        const student = {
            name: document.getElementById("studentName").value,
            email: document.getElementById("studentEmail").value,
            course: document.getElementById("course").value,
            age: Number(document.getElementById("age").value),
        };

        try {
            if (editingId) {
                await apiRequest(`/students/${editingId}`, "PUT", student);

                document.getElementById("studentMessage").textContent =
                    "Student updated successfully!";
            } else {
                await apiRequest("/students", "POST", student);

                document.getElementById("studentMessage").textContent =
                    "Student added successfully!";
            }

            resetForm();
            await getStudents();
        } catch (error) {
            document.getElementById("studentMessage").textContent =
                error.message;
        }
    });

// Edit student
function editStudent(student) {
    editingId = student.id;

    document.getElementById("studentName").value = student.name;
    document.getElementById("studentEmail").value = student.email;
    document.getElementById("course").value = student.course;
    document.getElementById("age").value = student.age;

    document.getElementById("formTitle").textContent = "Edit Student";
    document.getElementById("saveButton").textContent = "Update Student";

    document.getElementById("studentForm").scrollIntoView({
        behavior: "smooth",
    });
}

// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        await apiRequest(`/students/${id}`, "DELETE");

        document.getElementById("studentMessage").textContent =
            "Student deleted successfully!";

        await getStudents();
    } catch (error) {
        document.getElementById("studentMessage").textContent = error.message;
    }
}

// Reset form
function resetForm() {
    editingId = null;

    document.getElementById("studentForm").reset();
    document.getElementById("formTitle").textContent = "Add Student";
    document.getElementById("saveButton").textContent = "Add Student";
}

// Logout
async function logout() {
    try {
        await apiRequest("/logout", "POST");
    } catch (error) {
        console.error(error);
    }

    token = null;
    localStorage.removeItem("api_token");

    document.getElementById("studentSection").hidden = true;
    document.getElementById("authSection").hidden = false;
}

// Restore session when page loads
async function checkSession() {
    if (!token) return;

    try {
        await showDashboard();
    } catch (error) {
        token = null;
        localStorage.removeItem("api_token");

        document.getElementById("studentSection").hidden = true;
        document.getElementById("authSection").hidden = false;
    }
}

checkSession();
