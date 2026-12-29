
<?php
session_start();

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $age = filter_var($_POST['age'] ?? '', FILTER_VALIDATE_INT);

    $errors = [];

    // Server-side validation
    if (empty($name)) {
        $errors[] = "Name is required.";
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Enter a valid email.";
    }

    if ($age === false || $age < 1 || $age > 120) {
        $errors[] = "Enter a valid age.";
    }

    if (empty($errors)) {

        // Store name in session
        $_SESSION['username'] = $name;

        echo "<h2>Registration Successful!</h2>";

        // Prevent XSS
        echo "Name: " .
            htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . "<br>";

        echo "Email: " .
            htmlspecialchars($email, ENT_QUOTES, 'UTF-8') . "<br>";

        echo "Age: " .
            htmlspecialchars((string)$age, ENT_QUOTES, 'UTF-8');

        echo "<br><br><a href='session.php'>View Session</a>";

    } else {

        echo "<h2>Validation Errors</h2>";

        foreach ($errors as $error) {
            echo htmlspecialchars($error, ENT_QUOTES, 'UTF-8') . "<br>";
        }

        echo "<br><a href='index.php'>Go Back</a>";
    }

} else {
    echo "Invalid request.";
}
?>
