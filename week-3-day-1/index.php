
<?php
$name = "Paaral";
$age = 20;
$course = "Computer Science";

$subjects = ["PHP", "JavaScript", "Python", "Java"];

echo "<h2>PHP Fundamentals</h2>";

echo "Name: $name<br>";
echo "Age: $age<br>";
echo "Course: $course<br>";

echo "<h3>Subjects using foreach</h3>";
foreach ($subjects as $subject) {
    echo $subject . "<br>";
}

echo "<h3>Numbers using for loop</h3>";
for ($i = 1; $i <= 5; $i++) {
    echo $i . " ";
}

echo "<h3>Conditional statement</h3>";
if ($age >= 18) {
    echo "<br>You are eligible.";
} else {
    echo "<br>You are not eligible.";
}

// GET superglobal
if (isset($_GET['city'])) {
    echo "<p>City: " .
        htmlspecialchars($_GET['city'], ENT_QUOTES, 'UTF-8') .
        "</p>";
}
?>

<hr>

<h2>User Registration Form</h2>

<form action="process.php" method="POST">
    <label>Name:</label>
    <input type="text" name="name" required>
    <br><br>

    <label>Email:</label>
    <input type="email" name="email" required>
    <br><br>

    <label>Age:</label>
    <input type="number" name="age" required>
    <br><br>

    <button type="submit">Submit</button>
</form>

<hr>

<h3>GET Method Example</h3>
<form method="GET" action="index.php">
    <input type="text" name="city" placeholder="Enter city">
    <button type="submit">Show City</button>
</form>
