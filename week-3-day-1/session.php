
<?php
session_start();

if (isset($_SESSION['username'])) {

    $username = htmlspecialchars(
        $_SESSION['username'],
        ENT_QUOTES,
        'UTF-8'
    );

    echo "<h2>Welcome, $username!</h2>";
    echo "<p>Session is active.</p>";

    echo "<a href='session.php?logout=1'>Logout</a>";

} else {
    echo "No active session. Please register first.";
}

// Destroy session when logging out
if (isset($_GET['logout'])) {
    session_unset();
    session_destroy();

    echo "<p>You have been logged out.</p>";
}
?>
