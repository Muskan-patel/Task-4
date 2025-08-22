<?php
include 'auth.php';
checkLogin();
?>
<!DOCTYPE html>
<html>
<head>
    <title>Home</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
<h1>Welcome, <?php echo $_SESSION['username']; ?>!</h1>
<p>Role: <?php echo $_SESSION['role']; ?></p>

<?php if ($_SESSION['role'] === 'admin'): ?>
    <a href="admin_panel.php">Go to Admin Panel</a>
<?php endif; ?>

<br><a href="logout.php">Logout</a>
</body>
</html>
