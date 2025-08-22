<?php
include 'auth.php';
checkLogin();
checkAdmin();
?>
<!DOCTYPE html>
<html>
<head>
    <title>Admin Panel</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
<h1>Admin Panel</h1>
<p>Only admin can see this page.</p>
<a href="index.php">Back to Home</a>
</body>
</html>
