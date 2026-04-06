<?php

function getHtmlThankYouForDonating(
  $donationDate,
  $donorDesignation,
  $donorFrequency,
  $amount,
  $donorCard,
  $donorName,
  $donorEmail,
  $remarks,
  $IMAGES_URL
) {
  $html = '
    <body>
    <style>
      @import url("https://fonts.cdnfonts.com/css/Helvetica Neue-neue-9");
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
            <img src="' . $IMAGES_URL . '/logo-awhai.webp" alt="wfs" />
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
            Thank you for Donating
          </h1>
          <div
            style="
              padding: 20px;
              border-top: 1px solid #f3f3f3;
              color: #505050;
              background-color: #ddfcf7;
              border: 1px solid #ddd;
            "
          >
            <table style="margin-bottom: 20px; font-size: 14px" class="info">
              <tr>
                <td
                  style="
                    width: 160px;
                    font-weight: 600;
                    padding-top: 6px;
                    color: #505050;
                  "
                >
                  Designation:
                </td>
                <td>' . $donorDesignation . '</td>
              </tr>

              <tr>
                <td
                  style="
                    width: 160px;
                    font-weight: 600;
                    padding-top: 6px;
                    color: #505050;
                  "
                >
                  Frequency:
                </td>
                <td style="">' . $donorFrequency . '</td>
              </tr>

              <tr>
                <td
                  style="
                    width: 160px;
                    font-weight: 600;
                    padding-top: 6px;
                    color: #505050;
                  "
                >
                  Amount:
                </td>
                <td style="">$' . $amount . '</td>
              </tr>

              <tr>
                <td
                  style="
                    width: 160px;
                    font-weight: 600;
                    padding-top: 6px;
                    color: #505050;
                    white-space: nowrap;
                  "
                >
                  Payment Method:
                </td>
                <td style="">' . $donorCard . '</td>
              </tr>

              <tr>
                <td
                  style="
                    width: 160px;
                    font-weight: 600;
                    padding-top: 6px;
                    color: #505050;
                  "
                >
                  Date:
                </td>
                <td style="">' . $donationDate . '</td>
              </tr>

              <tr>
                <td
                  style="
                    width: 160px;
                    font-weight: 600;
                    padding-top: 6px;
                    color: #505050;
                  "
                >
                  Name:
                </td>
                <td style="">' . $donorName . '</td>
              </tr>

              <tr>
                <td
                  style="
                    width: 160px;
                    font-weight: 600;
                    padding-top: 6px;
                    color: #505050;
                  "
                >
                  Email:
                </td>
                <td style="">' . $donorEmail . '</td>
              </tr>

              <tr>
                <td
                  style="
                    width: 160px;
                    font-weight: 600;
                    padding-top: 6px;
                    color: #505050;
                    vertical-align: top;
                  "
                >
                  Remarks:
                </td>
                <td style="">
                  ' . $remarks . '
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>

      <div style="text-align: center; padding: 40px 0px; margin: 0 40px">
        <p style="font-size: 10px; line-height: 1.4; opacity: 0.5">
          &copy; ' . date("Y") . ' World Focus Inc | All Rights Reserved
        </p>
      </div>
    </body>
  </body>
';
  return $html;
}
