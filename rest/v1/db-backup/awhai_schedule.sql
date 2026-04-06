-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 02, 2025 at 06:56 AM
-- Server version: 10.4.27-MariaDB
-- PHP Version: 8.2.0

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
-- Table structure for table `awhai_schedule`
--

CREATE TABLE `awhai_schedule` (
  `schedule_aid` int(11) NOT NULL,
  `schedule_is_active` tinyint(1) NOT NULL, 
  `schedule_start_date` varchar(20) NOT NULL,
  `schedule_end_date` varchar(20) NOT NULL,
  `schedule_practitioner_id` int(11) NOT NULL,
  `schedule_practitioner_first_name` varchar(255) NOT NULL,
  `schedule_practitioner_last_name` varchar(255) NOT NULL,
  `schedule_practitioner_email` varchar(255) NOT NULL,
  `schedule_remarks` text NOT NULL,
  `schedule_created` datetime NOT NULL,
  `schedule_datetime` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `awhai_schedule`
--
ALTER TABLE `awhai_schedule`
  ADD PRIMARY KEY (`schedule_aid`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `awhai_schedule`
--
ALTER TABLE `awhai_schedule`
  MODIFY `schedule_aid` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
