-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 08, 2026 at 09:39 PM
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
-- Database: `ujutabel`
--

-- --------------------------------------------------------

--
-- Table structure for table `distantsid`
--

CREATE TABLE `distantsid` (
  `id` int(11) NOT NULL,
  `nimi` varchar(50) NOT NULL,
  `meetrit` int(11) NOT NULL,
  `viis` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `distantsid`
--

INSERT INTO `distantsid` (`id`, `nimi`, `meetrit`, `viis`) VALUES
(1, '50m vabalt', 50, 'vabalt'),
(2, '100m vabalt', 100, 'vabalt'),
(3, '50m rinnuli', 50, 'rinnuli'),
(4, '100m rinnuli', 100, 'rinnuli'),
(5, '50m selili', 50, 'selili'),
(6, '50m liblikas', 50, 'liblikas'),
(7, '100m vabalt', 100, 'vabalt');

-- --------------------------------------------------------

--
-- Stand-in structure for view `edetabel`
-- (See below for the actual view)
--
CREATE TABLE `edetabel` (
`distants` varchar(50)
,`sportlane` varchar(201)
,`parim_aeg` decimal(10,3)
,`kuupaev` date
,`voistlus` varchar(100)
);

-- --------------------------------------------------------

--
-- Table structure for table `sportlased`
--

CREATE TABLE `sportlased` (
  `id` int(11) NOT NULL,
  `nimi` varchar(100) DEFAULT NULL,
  `perenimi` varchar(100) DEFAULT NULL,
  `sugu` varchar(100) DEFAULT NULL,
  `rahvas` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sportlased`
--

INSERT INTO `sportlased` (`id`, `nimi`, `perenimi`, `sugu`, `rahvas`) VALUES
(1, 'Markus', 'Tamm', 'M', 'Eesti'),
(2, 'Anna', 'Kask', 'N', 'Eesti'),
(3, 'Ivan', 'Petrov', 'M', 'Venemaa'),
(4, 'Laura', 'Saar', 'N', 'Eesti'),
(5, 'Maksim', 'Ivanov', 'M', 'Venemaa'),
(6, 'Katri', 'Lepp', 'N', 'Eesti'),
(7, 'Oleg', 'Smirnov', 'M', 'Venemaa'),
(8, 'Maria', 'Kuznetsova', 'N', 'Venemaa');

-- --------------------------------------------------------

--
-- Table structure for table `tulemused`
--

CREATE TABLE `tulemused` (
  `id` int(11) NOT NULL,
  `voistlus_id` int(11) NOT NULL,
  `sportlane_id` int(11) NOT NULL,
  `distants_id` int(11) NOT NULL,
  `aeg` decimal(10,3) DEFAULT NULL,
  `koht` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tulemused`
--

INSERT INTO `tulemused` (`id`, `voistlus_id`, `sportlane_id`, `distants_id`, `aeg`, `koht`) VALUES
(1, 1, 1, 1, 25.500, 1),
(2, 1, 2, 1, 26.800, 2),
(3, 1, 3, 1, 27.200, 3),
(4, 6, 4, 5, 24.420, 2);

-- --------------------------------------------------------

--
-- Table structure for table `voistlused`
--

CREATE TABLE `voistlused` (
  `id` int(11) NOT NULL,
  `kuupaev` date DEFAULT NULL,
  `kursus` varchar(100) DEFAULT NULL,
  `linn` varchar(100) DEFAULT NULL,
  `nimi` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `voistlused`
--

INSERT INTO `voistlused` (`id`, `kuupaev`, `kursus`, `linn`, `nimi`) VALUES
(1, '2026-03-10', '25m', 'Keila', 'Swimclubi \"Kevadvoistlus\"'),
(2, '2026-03-14', '25m', 'Kohtla-Jarve', 'Ida-Virumaa ujumistahed II etapp'),
(3, '2026-03-14', '25m', 'Parnu', 'Sajaste ujumisvoistlus'),
(4, '2026-03-14', '25m', 'Tallinn', 'KUK kontrollvoistlus'),
(5, '2026-03-14', '25m', 'Tallinn', 'Lestaujumise Eesti karika 2 etapp'),
(6, '2026-03-27', '50m', 'Tartu', 'MadWave Challenge'),
(7, '2026-03-28', '25m', 'Keila', 'Ujumisvoistlus Koik Meie Pardikesed III etapp'),
(8, '2026-03-29', '50m', 'Tartu', 'MadWave Finswimming');

-- --------------------------------------------------------

--
-- Structure for view `edetabel`
--
DROP TABLE IF EXISTS `edetabel`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `edetabel`  AS SELECT `d`.`nimi` AS `distants`, concat(`s`.`nimi`,' ',`s`.`perenimi`) AS `sportlane`, min(`t`.`aeg`) AS `parim_aeg`, `v`.`kuupaev` AS `kuupaev`, `v`.`nimi` AS `voistlus` FROM (((`tulemused` `t` join `sportlased` `s` on(`t`.`sportlane_id` = `s`.`id`)) join `distantsid` `d` on(`t`.`distants_id` = `d`.`id`)) join `voistlused` `v` on(`t`.`voistlus_id` = `v`.`id`)) GROUP BY `d`.`id`, `s`.`id` ORDER BY `d`.`nimi` ASC, min(`t`.`aeg`) ASC ;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `distantsid`
--
ALTER TABLE `distantsid`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `sportlased`
--
ALTER TABLE `sportlased`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tulemused`
--
ALTER TABLE `tulemused`
  ADD PRIMARY KEY (`id`),
  ADD KEY `voistlus_id` (`voistlus_id`),
  ADD KEY `sportlane_id` (`sportlane_id`),
  ADD KEY `distants_id` (`distants_id`);

--
-- Indexes for table `voistlused`
--
ALTER TABLE `voistlused`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `distantsid`
--
ALTER TABLE `distantsid`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `sportlased`
--
ALTER TABLE `sportlased`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `tulemused`
--
ALTER TABLE `tulemused`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `voistlused`
--
ALTER TABLE `voistlused`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `tulemused`
--
ALTER TABLE `tulemused`
  ADD CONSTRAINT `tulemused_ibfk_1` FOREIGN KEY (`voistlus_id`) REFERENCES `voistlused` (`id`),
  ADD CONSTRAINT `tulemused_ibfk_2` FOREIGN KEY (`sportlane_id`) REFERENCES `sportlased` (`id`),
  ADD CONSTRAINT `tulemused_ibfk_3` FOREIGN KEY (`distants_id`) REFERENCES `distantsid` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
