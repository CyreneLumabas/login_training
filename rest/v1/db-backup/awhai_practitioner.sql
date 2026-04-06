-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 18, 2025 at 05:58 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `viter_awhai`
--

-- --------------------------------------------------------

--
-- Table structure for table `awhai_practitioner`
--

CREATE TABLE `awhai_practitioner` (
  `practitioner_aid` int(11) NOT NULL,
  `practitioner_is_active` tinyint(1) NOT NULL,
  `practitioner_first_name` varchar(128) NOT NULL,
  `practitioner_last_name` varchar(128) NOT NULL,
  `practitioner_middle_name` varchar(128) NOT NULL,
  `practitioner_email` varchar(200) NOT NULL,
  `practitioner_phone` varchar(200) NOT NULL,
  `practitioner_services_id` varchar(20) NOT NULL,
  `practitioner_services_name` varchar(100) NOT NULL,
  `practitioner_rate` varchar(50) NOT NULL,
  `practitioner_photo` text NOT NULL,
  `practitioner_remarks` varchar(200) NOT NULL,
  `practitioner_country_id` int(20) NOT NULL,
  `practitioner_country` varchar(128) NOT NULL,
  `practitioner_created` datetime NOT NULL,
  `practitioner_updated` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `awhai_practitioner`
--

INSERT INTO `awhai_practitioner` (`practitioner_aid`, `practitioner_is_active`, `practitioner_first_name`, `practitioner_last_name`, `practitioner_middle_name`, `practitioner_email`, `practitioner_phone`, `practitioner_services_id`, `practitioner_services_name`, `practitioner_rate`, `practitioner_photo`, `practitioner_remarks`, `practitioner_country_id`, `practitioner_country`, `practitioner_created`, `practitioner_updated`) VALUES
(2, 1, 'Luke', 'Rubico', 'Macandili', 'lourenisobel18@gmail.com', '90909909666', '3', 'Exercises', '233', '', 'ccccccc', 0, '', '2025-11-12 09:15:29', '2025-11-24 10:25:04'),
(7, 1, 'James', 'Reid', '', 'emmszhii@gmail.com', '091234567', '', '', '123', '[{\"name\":\"bejo king julius_1757654582968_1763957836489.png\",\"id\":\"1GDAtP2wwa2sEtNatcTUkKLr_eFnAajQd\",\"datetime\":\"2025-11-24 12:17:51\"}]', 'test', 0, '', '2025-11-24 12:17:45', '2025-11-24 12:17:45'),
(15, 0, 'aaa', 'aaa', '', 'wewe@gmail.com', '9865325412', '', '', '0.00', '', 'asdasd', 2, 'russiasss', '2025-12-18 09:08:32', '2025-12-18 09:08:32');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `awhai_practitioner`
--
ALTER TABLE `awhai_practitioner`
  ADD PRIMARY KEY (`practitioner_aid`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `awhai_practitioner`
--
ALTER TABLE `awhai_practitioner`
  MODIFY `practitioner_aid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
