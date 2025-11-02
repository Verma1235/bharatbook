<?php
$server="localhost";
$user="root";
$password="";
$file="socialmedia";

$conn =mysqli_connect($server,$user,$password,$file);
if(!$conn){
    die("Server Error !!".mysqli_connect_error());
}




?>