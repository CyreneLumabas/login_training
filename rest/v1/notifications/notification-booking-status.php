<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require_once 'PHPMailer/PHPMailer.php';
require_once 'PHPMailer/SMTP.php';
require_once 'PHPMailer/Exception.php';

include_once("mail-config.php");
include_once("templates/booking-template-status.php");

function sendEmailBookingStatus($email, $subject, $title, $data, $link = '')
{
	//trigger exception in a "try" block
	try {
		$mail = new PHPMailer(true);
		$mail->CharSet = "UTF-8";
		$mail->isSMTP();
		$mail->Host = HOST;
		$mail->Port = PORT;
		$mail->SMTPSecure = SMTPSECURE;
		$mail->SMTPAuth = true;
		$mail->Username = USERNAME; // if gmail use your gmail email
		$mail->Password = PASSWORD; // if gmail use your email password
		$mail->Subject = $subject;
		$mail->setFrom(USERNAME, FROM);
		$mail->isHTML(true);
		$mail->Body = getHtmlBookingStatusTemplate(
			$title,
			$data,
			$link,
			ROOT_DOMAIN,
			IMAGES_URL
		);
		$mail->addAddress($email);

		if ($mail->Send()) {
			return array(
				"mail_success" => true
			);
		} else {
			return array(
				"send_error" => "Could not send email. Please contact support.",
				"mail_success" => false
			);
		}
	}
	//catch exception
	catch (Exception $e) {
		return array(
			"mail_error" => $e->getMessage(),
			"error_message" => "Could not authenticate. Please make sure your email and password are correct.",
			"mail_success" => false
		);
	}
}
