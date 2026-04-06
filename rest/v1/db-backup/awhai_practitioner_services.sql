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
-- Table structure for table `awhai_practitioner_services`
--

CREATE TABLE `awhai_practitioner_services` (
  `practitioner_services_aid` int(11) NOT NULL,
  `practitioner_services_is_active` tinyint(1) NOT NULL,
  `practitioner_services_practitioner_id` int(11) NOT NULL,
  `practitioner_services_practitioner_first_name` varchar(255) NOT NULL,
  `practitioner_services_practitioner_last_name` varchar(255) NOT NULL,
  `practitioner_services_service_id` int(11) NOT NULL,
  `practitioner_services_service_name` varchar(255) NOT NULL,
  `practitioner_services_service_amount` varchar(20) NOT NULL,
  `practitioner_services_created` datetime NOT NULL,
  `practitioner_services_datetime` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `awhai_practitioner_services`
--

INSERT INTO `awhai_practitioner_services` (`practitioner_services_aid`, `practitioner_services_is_active`, `practitioner_services_practitioner_id`, `practitioner_services_practitioner_first_name`, `practitioner_services_practitioner_last_name`, `practitioner_services_service_id`, `practitioner_services_service_name`, `practitioner_services_service_amount`, `practitioner_services_created`, `practitioner_services_datetime`) VALUES
(7, 1, 2, 'Luke', 'Rubico', 3, 'Exercises', '', '2025-11-24 10:25:04', '2025-11-24 10:25:04'),
(8, 1, 2, 'Luke', 'Rubico', 5, 'Life Coaching', '', '2025-11-24 10:25:04', '2025-11-24 10:25:04'),
(9, 1, 2, 'Luke', 'Rubico', 8, 'Mentoring', '', '2025-11-24 10:25:04', '2025-11-24 10:25:04'),
(10, 1, 2, 'Luke', 'Rubico', 9, 'Teaching', '', '2025-11-24 10:25:04', '2025-11-24 10:25:04'),
(11, 1, 7, 'James', 'Reid', 3, 'Exercises', '', '2025-11-24 12:17:45', '2025-11-24 12:17:45'),
(12, 1, 7, 'James', 'Reid', 5, 'Life Coaching', '', '2025-11-24 12:17:45', '2025-11-24 12:17:45'),
(13, 1, 7, 'James', 'Reid', 9, 'Teaching', '', '2025-11-24 12:17:45', '2025-11-24 12:17:45'),
(14, 1, 7, 'James', 'Reid', 8, 'Mentoring', '', '2025-11-24 12:17:45', '2025-11-24 12:17:45'),
(22, 1, 15, 'aaa', 'aaa', 5, 'Life Coaching', '100', '2025-12-18 09:08:32', '2025-12-18 09:08:32');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `awhai_practitioner_services`
--
ALTER TABLE `awhai_practitioner_services`
  ADD PRIMARY KEY (`practitioner_services_aid`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `awhai_practitioner_services`
--
ALTER TABLE `awhai_practitioner_services`
  MODIFY `practitioner_services_aid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
