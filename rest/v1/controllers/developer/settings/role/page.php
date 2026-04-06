<?php

// imports
// set http header
require '../../../../core/header.php';
// functions 
require '../../../../core/functions.php';
// models php
require '../../../../models/developer/settings/Role.php';

$conn = null;
$conn = checkDbConnection();

$val = new Role($conn);

if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    checkApiKey();

    if (array_key_exists("start", $_GET)) {
        $val->column_start = $_GET['start'];
        $val->column_total = 10;

        checkLimitId($val->column_start, $val->column_total);
        $query = checkReadLimit($val);
        $total_result = checkReadAll($val);
        http_response_code(200);

        checkReadQuery(
            $query,
            $total_result,
            $val->column_start,
            $val->column_total
        );
    }
}
