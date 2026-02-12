<?php

// wait a second to simulate a some latency
// usleep(1000000);

if($_SERVER['HTTPS'] != "on"){
	$protocol = "http://";
}else{
	$protocol = "https://";
}

$local = $protocol.$_SERVER['SERVER_NAME'];
$remote = substr($_SERVER['HTTP_REFERER'], 0, strlen($local));

$success = false;

if( ($local == $remote) && isset($_POST['emailaddress']) ) {
	//submitted from this page, lets process submission..
	
	
	$email = trim($_POST['emailaddress']);
	//if(!eregi("^[_a-z0-9-]+(\.[_a-z0-9-]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$", $email)) {
	//if (!ereg("^[a-zA-Z0-9\-\.]+@[a-zA-Z0-9\-]+\.[a-zA-Z0-9\-\.]+$", $email)){
	if (filter_var($email, FILTER_VALIDATE_EMAIL) === FALSE){
		$error[] = 'Please leave a valid email address';
	}	
	
	if (isset($_POST['message'])) {
			$error[] = 'No spam please';
	}
	if(!is_array($error)){
		// no errors, time to email data.
		$subject = 'TWOBYTE mailing list Registration';
		$recipient = 'hi@twobyte.com';
		//$phone = trim($_POST['phone']);
		$header = "From: TwoByte Website <form@twobyte.com>\r\n";
		//$header .= "Bcc: toby@designwildwest.com\r\n";
		
		$mail_body = "New webform submission from ".$local." \r\nEmail: ".$email." \r\n";
		
		$sent = mail($recipient, $subject, $mail_body, $header);
		if(!$sent){
			$error[] = 'Sorry there was an error sending your details, please try again later.';
		}else{
			$success = true;
		}
		
	}
	
	
}else{
	$error[] = 'Form referrer not recognised.';
}

// !!! IMPORTANT !!! - the server must set the content type to XML 
header('Content-type: text/xml'); 
if($success){
	echo '<root><status>success</status><message>Thank you, the email address of '. $_POST['emailaddress'] . ' has been submitted.</message></root>'; 
}else{
	echo '<root><status>fail</status><message>Sorry there has been an error: '. implode('. ',$error) . '</message></root>';
	}
?>