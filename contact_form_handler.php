<?php
$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

//database connection
$conn = new mysqli('localhost','root','','the_style_room');
if($conn->connect_error){
    die('Connection Failed : '.$conn->connect_error );
}
else{
    $stmt = $conn->prepare("insert into contact_details(name, email, message) values(?,?,?)");
    $stmt->bind_param("sss",$name,$email,$message);
    $stmt->execute();
    echo "Information Saved...";
    $stmt->close();
    $conn->close();
}

?>
