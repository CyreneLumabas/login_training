<?php

function getHtmlBookingStatusTemplate(
  $title,
  $data,
  $link,
  $ROOT_DOMAIN,
  $IMAGES_URL
) {
  $html = '
  <style>
  @import url(https://fonts.cdnfonts.com/css/Helvetica Neue-neue-9");
  * {
    padding: 0;
    margin: 0;
    box-sizing: border-box;
  } 
  p {
    margin-bottom: 10px;
    font-size: 14px;
  } 
  .info td {
    padding: 2px;
    font-size: 14px;
  }
  table {
    border-spacing: 0;
  }
</style>
<body
  style="
    background-color: #f0f0f0;
    font-family: Helvetica Neue, sans-serif;
    line-height: 1.6;
    padding: 10px 0;
    background-color: #fff;
  "
>
  <div style="width: 100%; max-width: 500px; margin: 10px auto">
    <div style="padding: 10px 10px 0px">
    <div style="text-align: left; ">
        <img
          src="' . $IMAGES_URL . '/logo-awhai.webp"
          alt="awhai"
          style="padding: 4px 0"
        />
      </div>
    </div>
    <div style="padding: 0 10px 0px"> 
      <div
        style="
          margin-top: 20px;
          padding: 20px; 
          color: #505050;
          background-color: #f0f0f0; 
        "
      >
      <h1
        style=" 
          line-height: 1.2;
          margin: 20px 0px 15px;
          font-size: 18px;
          width: 70%;
          color: black;
        "
      >
        ' . $title . '
      </h1>
      <table style="margin-bottom: 20px" class="info">
               <tr>
              <td style="width: 120px;font-size: 15px;font-weight:bold;">Status :</td>
              <td style="font-size: 15px;">' . $data['booking_status_name'] . '</td>
              </tr>
               <tr>
              <td style="width: 120px;font-size: 15px;font-weight:bold;">Client Name:</td>
              <td style="font-size: 15px;">' . $data['booking_client_last_name'] . ', ' . $data['booking_client_first_name'] . '</td>
              </tr> 
               <tr>
              <td style="width: 120px;font-size: 15px;font-weight:bold;">Email:</td>
              <td style="font-size: 15px;">' . $data['booking_client_email'] . '</td>
              </tr>
               <tr>
              <td style="width: 120px;font-size: 15px;font-weight:bold;">Contact:</td>
              <td style="font-size: 15px;">' . $data['booking_client_phone'] . '</td>
              </tr>
               <tr>
              <td style="width: 120px;font-size: 15px;font-weight:bold;">Date:</td>
              <td style="font-size: 15px;">' . $data['available_date_formated'] . '</td>
              </tr>
               <tr>
              <td style="width: 120px;font-size: 15px;font-weight:bold;">Time:</td>
              <td style="font-size: 15px;">' . $data['available_time'] . '</td>
              </tr> 
               <tr>
              <td style="width: 120px;font-size: 15px;font-weight:bold;">Practitioner :</td>
              <td style="font-size: 15px;">' . $data['booking_practitioner_last_name'] . ', ' . $data['booking_practitioner_first_name'] . '</td>
              </tr>
               <tr>
              <td style="width: 120px;font-size: 15px;font-weight:bold;">Services:</td>
              <td style="font-size: 15px;">' . $data['booking_services_name'] . '</td>
              </tr>
            </table>
      </div> 
      <div
        style="
          text-align: center;
          padding: 20px 0px; 
          margin: 0 40px;
        "
      >
      <p style="font-size: 10px; line-height: 1.4; opacity: 0.5">
          &copy; ' . date("Y") . ' Academy for Wholistic Healing Arts | All Rights Reserved
      </p>
      </div>
    </div>
  </body>
';
  return $html;
}
