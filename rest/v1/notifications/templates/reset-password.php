<?php

function getHtmlResetPassword(
  $password_link,
  $email,
  $key,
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
      <div style="text-align: left">
        <img
          src="' . $IMAGES_URL . '/logo-awhai.webp"
          alt=""
        />
      </div>
    </div>
    <div style="padding: 0 10px 0px">
      <h1
        style="
          padding-bottom: 20px;
          line-height: 1.2;
          margin: 20px 0 0px;
          font-size: 18px;
          width: 70%;
          color: black;
        "
      >
        Reset Password
      </h1>
      <div
        style="
          padding: 20px;
          border-top: 1px solid #f3f3f3;
          color: #505050;
          background-color: #f9f9f9;
          border: 1px solid #ddd;
        "
      >
        <p style="margin-bottom: 20px">
          It looks like you need to reset your password using
          <strong>' . $email . '</strong> as account email address.
          Please click the button below to reset your password
          and start using the Academy for Wholistic Healing Arts App Portal.
        </p>

        <a
        href="' . $ROOT_DOMAIN . '' . $password_link . '?key=' . $key . '"
          style="
            padding: 0 25px;
            background-color: #fbd501;
            color: #fff;
            display: inline-block;
            text-decoration: none;
            font-size: 12px;
            border-radius: 30px;
            margin-bottom: 10px;
            line-height: 28px;
          "
          >Reset</a
        >

        <p style="margin-bottom: 10px">
        If you did not request a password reset, then just ignore this message.
        </p>
      </div>
    </div>
          <p style="font-size: 12px; padding: 0 10px">
            Having issues with the link? try to paste this text on the browser
            URL:
            <a
              target="_blank"
              rel="nofollow"
              style="
                font-size: 12px;
                font-family: Helvetica Neue, sans-serif;
                text-decoration: none;
                color: #505050;
              "
              >' . $ROOT_DOMAIN . '' . $password_link . '?key=' . $key . '</a
      >
          </p>
        </div>
      </div>

      <div
        style="
          text-align: center;
          padding: 20px 0px;
          border-top: 1px solid #ddd;
          margin: 0 40px;
        "
      >
        <p style="font-size: 10px; line-height: 1.4; opacity: 0.5">
          &copy; ' . date("Y") . ' All Rights Reserved <br />
          Academy for Wholistic Healing Arts
          <br />
          Unit 2308, Cityland Herrera Tower, Rufino St. Corner Valero St., Salcedo Village, Makati City, Philippine
        </p>
      </div>
    </div>
  </body>
';
  return $html;
}
