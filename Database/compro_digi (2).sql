-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 03, 2026 at 05:21 AM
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
-- Database: `compro_digi`
--

-- --------------------------------------------------------

--
-- Table structure for table `aktivitas`
--

CREATE TABLE `aktivitas` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `nama_user` varchar(100) NOT NULL,
  `action` varchar(50) NOT NULL,
  `module` varchar(100) NOT NULL,
  `platform` varchar(50) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `aktivitas`
--

INSERT INTO `aktivitas` (`id`, `user_id`, `nama_user`, `action`, `module`, `platform`, `description`, `created_at`) VALUES
(1, 3, 'Vinn', 'Login', 'Authentication', NULL, 'Vinn login ke sistem', '2026-07-30 06:15:33'),
(2, 3, 'Vinn', 'Login', 'Authentication', NULL, 'Vinn login ke sistem', '2026-07-30 07:03:02'),
(3, 3, 'Vinn', 'Edit', 'Postingan', NULL, 'Mengubah postingan \"tessssss\"', '2026-07-30 07:45:04'),
(4, 3, 'Vinn', 'Edit', 'Postingan', NULL, 'Mengubah postingan \"tes\"', '2026-07-30 07:45:41'),
(5, 3, 'Vinn', 'Create', 'Postingan', NULL, 'Menambahkan postingan \"ssss\"', '2026-07-30 07:46:23'),
(6, 3, 'Vinn', 'Publish', 'Postingan', NULL, 'Publish postingan \"ssss\"', '2026-07-30 07:47:45'),
(7, 3, 'Vinn', 'Publish', 'Postingan', NULL, 'Publish postingan \"tes\"', '2026-07-30 07:47:45'),
(8, 3, 'Vinn', 'Reject', 'Postingan', NULL, 'Reject postingan \"ssss\"', '2026-07-30 07:47:51'),
(9, 3, 'Vinn', 'Edit', 'Postingan', NULL, 'Mengubah postingan \"sssssssaaa\"', '2026-07-30 08:10:35'),
(10, 3, 'Vinn', 'Delete', 'Layanan', NULL, 'Menghapus layanan \"tes\"', '2026-07-30 08:11:34'),
(11, 3, 'Vinn', 'Create', 'Layanan', NULL, 'Menambahkan layanan \"tessss\"', '2026-07-30 08:11:48'),
(12, 3, 'Vinn', 'Delete', 'Layanan', NULL, 'Menghapus layanan \"tessss\"', '2026-07-30 08:11:50'),
(13, 3, 'Vinn', 'Create', 'Layanan', NULL, 'Menambahkan layanan \"tessss\"', '2026-07-30 08:12:03'),
(14, 3, 'Vinn', 'Publish', 'Postingan', NULL, 'Publish postingan \"sssssssaaa\"', '2026-07-30 09:25:05'),
(15, 3, 'Vinn', 'Delete', 'Postingan', NULL, 'Menghapus postingan \"sssssssaaa\"', '2026-07-30 09:25:25'),
(16, 1, 'Admin DIGI', 'Login', 'Authentication', NULL, 'Admin DIGI login ke sistem', '2026-07-30 09:40:09'),
(17, 1, 'Admin DIGI', 'Create', 'Layanan', NULL, 'Menambahkan layanan \"aaaa\"', '2026-07-30 09:40:49'),
(18, 3, 'Vinn', 'Login', 'Authentication', NULL, 'Vinn login ke sistem', '2026-07-30 09:40:59'),
(19, 1, 'Admin DIGI', 'Login', 'Authentication', NULL, 'Admin DIGI login ke sistem', '2026-07-30 09:49:03'),
(20, 3, 'Vinn', 'Login', 'Authentication', NULL, 'Vinn login ke sistem', '2026-07-31 01:38:08'),
(21, 3, 'Vinn', 'Logout', 'Authentication', NULL, 'Vinn keluar dari sistem', '2026-07-31 01:56:01'),
(22, 1, 'Admin DIGI', 'Login', 'Authentication', NULL, 'Admin DIGI login ke sistem', '2026-07-31 01:56:07'),
(23, 1, 'Admin DIGI', 'Edit', 'Produk Layanan', NULL, 'Admin DIGI mengubah produk layanan \"aaaa\"', '2026-07-31 02:07:11'),
(24, 1, 'Admin DIGI', 'Delete', 'Produk Layanan', NULL, 'Admin DIGI menghapus produk layanan \"aaaa\"', '2026-07-31 02:07:33'),
(25, 1, 'Admin DIGI', 'Create', 'Halaman', NULL, 'Admin DIGI menambahkan halaman \"aaaa\"', '2026-07-31 02:16:25'),
(26, 1, 'Admin DIGI', 'Delete', 'Halaman', NULL, 'Admin DIGI menghapus halaman \"aaaa\"', '2026-07-31 02:17:12'),
(27, 1, 'Admin DIGI', 'Create', 'Produk', NULL, 'Menambahkan produk \"aaaa\"', '2026-07-31 02:39:22'),
(28, 1, 'Admin DIGI', 'Delete', 'Produk', NULL, 'Menghapus produk \"aaaa\"', '2026-07-31 02:43:35'),
(29, 1, 'Admin DIGI', 'View Page', 'Produk', NULL, 'Admin DIGI membuka halaman Produk', '2026-07-31 03:17:12'),
(30, 1, 'Admin DIGI', 'View Page', 'Produk', NULL, 'Admin DIGI membuka halaman Produk', '2026-07-31 03:17:15'),
(31, 1, 'Admin DIGI', 'View Page', 'Produk', NULL, 'Admin DIGI membuka halaman Produk', '2026-07-31 03:27:07'),
(32, 1, 'Admin DIGI', 'View Page', 'Layanan', NULL, 'Admin DIGI membuka halaman Layanan', '2026-07-31 03:32:02'),
(33, 1, 'Admin DIGI', 'View Page', 'Produk', NULL, 'Admin DIGI membuka halaman Produk', '2026-07-31 03:32:18'),
(34, 1, 'Admin DIGI', 'View Page', 'Layanan', NULL, 'Admin DIGI membuka halaman Layanan', '2026-07-31 03:32:19'),
(35, 1, 'Admin DIGI', 'View Page', 'Produk Layanan', NULL, 'Admin DIGI membuka halaman Produk Layanan', '2026-07-31 03:33:47'),
(36, 1, 'Admin DIGI', 'View Page', 'Produk Layanan', NULL, 'Admin DIGI membuka halaman Produk Layanan', '2026-07-31 03:33:51'),
(37, 1, 'Admin DIGI', 'View Page', 'Produk Layanan', NULL, 'Admin DIGI membuka halaman Produk Layanan', '2026-07-31 03:34:16'),
(38, 1, 'Admin DIGI', 'View Page', 'Blog', NULL, 'Admin DIGI membuka halaman Blog', '2026-07-31 03:35:58'),
(39, 1, 'Admin DIGI', 'View Page', 'Blog', NULL, 'Admin DIGI membuka halaman Blog', '2026-07-31 03:36:00'),
(40, 1, 'Admin DIGI', 'View Page', 'Blog', NULL, 'Admin DIGI membuka halaman Blog', '2026-07-31 03:36:12'),
(41, 1, 'Admin DIGI', 'View Page', 'Sosial Media', NULL, 'Admin DIGI membuka halaman Sosial Media', '2026-07-31 03:37:44'),
(42, 1, 'Admin DIGI', 'View Page', 'Sosial Media', NULL, 'Admin DIGI membuka halaman Sosial Media', '2026-07-31 03:37:55'),
(43, 1, 'Admin DIGI', 'Logout', 'Authentication', NULL, 'Admin DIGI keluar dari sistem', '2026-07-31 03:58:14'),
(44, 3, 'Vinn', 'Login', 'Authentication', NULL, 'Vinn login ke sistem', '2026-07-31 03:58:20'),
(45, 3, 'Vinn', 'View Page', 'Blog', 'Microsoft Edge', 'Vinn membuka halaman Blog', '2026-07-31 04:24:39'),
(46, 3, 'Vinn', 'View Page', 'Produk', 'Microsoft Edge', 'Vinn membuka halaman Produk', '2026-07-31 04:24:40'),
(47, 1, 'Admin DIGI', 'Login', 'Authentication', NULL, 'Admin DIGI login ke sistem', '2026-07-31 04:26:33'),
(48, 1, 'Admin DIGI', 'Login', 'Authentication', NULL, 'Admin DIGI login ke sistem', '2026-07-31 04:32:04'),
(49, 1, 'Admin DIGI', 'View Page', 'Produk', 'Google Chrome', 'Admin DIGI membuka halaman Produk', '2026-07-31 04:32:11'),
(50, 1, 'Admin DIGI', 'View Page', 'Layanan', 'Google Chrome', 'Admin DIGI membuka halaman Layanan', '2026-07-31 04:32:11'),
(51, 1, 'Admin DIGI', 'View Page', 'Blog', 'Google Chrome', 'Admin DIGI membuka halaman Blog', '2026-07-31 04:32:12'),
(52, 3, 'Vinn', 'Login', 'Authentication', NULL, 'Vinn login ke sistem', '2026-07-31 06:04:27'),
(53, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-07-31 06:04:49'),
(54, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-07-31 06:05:49'),
(55, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-07-31 06:07:19'),
(56, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-07-31 06:35:48'),
(57, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-07-31 06:36:17'),
(58, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-07-31 06:39:50'),
(59, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-07-31 07:29:02'),
(60, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-07-31 07:40:58'),
(61, 3, 'Vinn', 'Edit', 'Pengaturan Lainnya', NULL, 'Mengubah \"aaaassssssss\"', '2026-07-31 08:06:57'),
(62, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-07-31 08:45:47'),
(63, 3, 'Vinn', 'Create', 'Postingan', NULL, 'Menambahkan postingan \"aaaa\"', '2026-07-31 08:45:54'),
(64, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-07-31 08:45:55'),
(65, 3, 'Vinn', 'View Page', 'Layanan', 'Google Chrome', 'Vinn membuka halaman Layanan', '2026-07-31 08:46:09'),
(66, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-07-31 08:46:10'),
(67, 3, 'Vinn', 'Delete', 'Postingan', NULL, 'Menghapus postingan \"aaaa\"', '2026-07-31 08:46:13'),
(68, 3, 'Vinn', 'Edit', 'Konfirmasi Postingan', NULL, 'Mengubah status menjadi Pending pada postingan \"tes\"', '2026-07-31 08:46:19'),
(69, 3, 'Vinn', 'Edit', 'Konfirmasi Postingan', NULL, 'Mempublish postingan \"tes\"', '2026-07-31 08:47:32'),
(70, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-07-31 09:48:48'),
(71, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-07-31 09:48:49'),
(72, 3, 'Vinn', 'Login', 'Authentication', NULL, 'Vinn login ke sistem', '2026-08-02 10:33:35'),
(73, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-08-02 10:33:45'),
(74, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-08-02 10:33:47'),
(75, 3, 'Vinn', 'View Page', 'Produk Layanan', 'Google Chrome', 'Vinn membuka halaman Produk Layanan', '2026-08-02 10:33:54'),
(76, 3, 'Vinn', 'View Page', 'Layanan', 'Google Chrome', 'Vinn membuka halaman Layanan', '2026-08-02 10:33:54'),
(77, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-08-02 10:33:55'),
(78, 3, 'Vinn', 'View Page', 'Produk', 'Google Chrome', 'Vinn membuka halaman Produk', '2026-08-02 10:34:40'),
(79, 3, 'Vinn', 'View Page', 'Produk Layanan', 'Google Chrome', 'Vinn membuka halaman Produk Layanan', '2026-08-02 10:34:49'),
(80, 3, 'Vinn', 'View Page', 'Produk', 'Google Chrome', 'Vinn membuka halaman Produk', '2026-08-02 10:34:50'),
(81, 3, 'Vinn', 'View Page', 'Layanan', 'Google Chrome', 'Vinn membuka halaman Layanan', '2026-08-02 10:34:50'),
(82, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-08-02 10:34:54'),
(83, 3, 'Vinn', 'Login', 'Authentication', NULL, 'Vinn login ke sistem', '2026-08-03 01:34:48'),
(84, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-08-03 01:35:12'),
(85, 3, 'Vinn', 'View Page', 'Produk', 'Google Chrome', 'Vinn membuka halaman Produk', '2026-08-03 01:35:31'),
(86, 3, 'Vinn', 'View Page', 'Produk', 'Google Chrome', 'Vinn membuka halaman Produk', '2026-08-03 01:35:37'),
(87, 3, 'Vinn', 'View Page', 'Produk', 'Google Chrome', 'Vinn membuka halaman Produk', '2026-08-03 01:35:40'),
(88, 3, 'Vinn', 'View Page', 'Produk Layanan', 'Google Chrome', 'Vinn membuka halaman Produk Layanan', '2026-08-03 01:35:41'),
(89, 3, 'Vinn', 'View Page', 'Produk Layanan', 'Google Chrome', 'Vinn membuka halaman Produk Layanan', '2026-08-03 01:35:43'),
(90, 3, 'Vinn', 'View Page', 'Produk', 'Google Chrome', 'Vinn membuka halaman Produk', '2026-08-03 01:39:23'),
(91, 3, 'Vinn', 'View Page', 'Layanan', 'Google Chrome', 'Vinn membuka halaman Layanan', '2026-08-03 01:39:24'),
(92, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-08-03 01:39:25'),
(93, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-08-03 02:02:25'),
(94, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-08-03 02:02:51'),
(95, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-08-03 02:02:52'),
(96, 3, 'Vinn', 'View Page', 'Produk Layanan', 'Google Chrome', 'Vinn membuka halaman Produk Layanan', '2026-08-03 02:02:53'),
(97, 3, 'Vinn', 'View Page', 'Produk', 'Google Chrome', 'Vinn membuka halaman Produk', '2026-08-03 02:02:53'),
(98, 3, 'Vinn', 'View Page', 'Produk Layanan', 'Google Chrome', 'Vinn membuka halaman Produk Layanan', '2026-08-03 02:02:54'),
(99, 3, 'Vinn', 'View Page', 'Layanan', 'Google Chrome', 'Vinn membuka halaman Layanan', '2026-08-03 02:02:58'),
(100, 3, 'Vinn', 'View Page', 'Produk Layanan', 'Google Chrome', 'Vinn membuka halaman Produk Layanan', '2026-08-03 02:02:58'),
(101, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-08-03 03:03:55'),
(102, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-08-03 03:05:46'),
(103, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-08-03 03:05:50'),
(104, 3, 'Vinn', 'View Page', 'Sosial Media', 'Google Chrome', 'Vinn membuka halaman Sosial Media', '2026-08-03 03:05:55'),
(105, 3, 'Vinn', 'View Page', 'Blog', 'Google Chrome', 'Vinn membuka halaman Blog', '2026-08-03 03:06:31'),
(106, 3, 'Vinn', 'View Page', 'Produk Layanan', 'Google Chrome', 'Vinn membuka halaman Produk Layanan', '2026-08-03 03:06:34'),
(107, 3, 'Vinn', 'View Page', 'Produk', 'Google Chrome', 'Vinn membuka halaman Produk', '2026-08-03 03:06:34'),
(108, 3, 'Vinn', 'Logout', 'Authentication', NULL, 'Vinn keluar dari sistem', '2026-08-03 03:07:15');

-- --------------------------------------------------------

--
-- Table structure for table `cms_sidebar`
--

CREATE TABLE `cms_sidebar` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `page_key` varchar(100) NOT NULL,
  `menu_group` enum('Pengaturan Umum','Postingan') NOT NULL,
  `urutan` int(11) DEFAULT 1,
  `status` enum('Aktif','Nonaktif') DEFAULT 'Aktif',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cms_sidebar`
--

INSERT INTO `cms_sidebar` (`id`, `nama`, `page_key`, `menu_group`, `urutan`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Beranda', 'berandaSetting', 'Pengaturan Umum', 1, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(2, 'FAQ', 'faqSetting', 'Pengaturan Umum', 2, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(3, 'Footer', 'footerSetting', 'Pengaturan Umum', 3, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(4, 'Home Kontak', 'homeKontakSetting', 'Pengaturan Umum', 4, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(5, 'Home Kegiatan', 'homeKegiatanSetting', 'Pengaturan Umum', 5, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(6, 'Home Mitra', 'homeMitraSetting', 'Pengaturan Umum', 6, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(7, 'Home Produk Digi', 'homeProdukSetting', 'Pengaturan Umum', 7, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(8, 'Home Tentang Digi', 'homeTentangDigiSetting', 'Pengaturan Umum', 8, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(9, 'Home Visi Misi', 'homeVisiMisiSetting', 'Pengaturan Umum', 9, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(10, 'Pengaturan Lainnya', 'pengaturanLainnya', 'Pengaturan Umum', 10, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(11, 'Produk', 'productsSetting', 'Postingan', 1, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(12, 'Blog', 'blogPage', 'Postingan', 2, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(13, 'Gallery', 'galleryPage', 'Postingan', 3, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(14, 'Karir', 'karirPage', 'Postingan', 4, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(15, 'Kegiatan', 'kegiatanPage', 'Postingan', 5, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18'),
(16, 'Sertifikat', 'sertifikatPage', 'Postingan', 6, 'Aktif', '2026-07-24 06:19:18', '2026-07-24 06:19:18');

-- --------------------------------------------------------

--
-- Table structure for table `contact_messages`
--

CREATE TABLE `contact_messages` (
  `id` int(11) NOT NULL,
  `nama` varchar(150) NOT NULL,
  `email` varchar(150) NOT NULL,
  `pesan` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact_messages`
--

INSERT INTO `contact_messages` (`id`, `nama`, `email`, `pesan`, `created_at`) VALUES
(2, 'Emily Watson', 'emily@gmail.com', 'Saya ingin konsultasi soal website perusahaan.', '2025-06-10 03:00:00'),
(3, 'David Carter', 'david@gmail.com', 'Apakah bisa buat aplikasi mobile juga?', '2025-06-10 03:00:00'),
(4, 'Olivia Hwang', 'oliv@gmail.com', 'Apakah bisa melakukan maintenance?', '2025-06-10 03:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `faq`
--

CREATE TABLE `faq` (
  `id` int(11) NOT NULL,
  `pertanyaan` text NOT NULL,
  `jawaban` text NOT NULL,
  `created_by` varchar(100) DEFAULT 'Admin Digi',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `faq`
--

INSERT INTO `faq` (`id`, `pertanyaan`, `jawaban`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'Apa itu Digi?', 'Digi adalah perusahaan digital yang menyediakan layanan website, aplikasi dan branding.', 'Admin Digi', '2026-07-21 02:21:32', '2026-07-21 02:21:32'),
(2, 'Bagaimana cara menghubungi Digi?', 'Hubungi kami melalui halaman kontak atau WhatsApp.', 'Admin Digi', '2026-07-21 02:21:32', '2026-07-21 02:21:32'),
(4, 'Berapa lama pengerjaan website?', 'Tergantung kompleksitas project, biasanya 2 sampai 8 minggu.', 'Admin Digi', '2026-07-21 02:21:32', '2026-07-24 08:18:47');

-- --------------------------------------------------------

--
-- Table structure for table `footer`
--

CREATE TABLE `footer` (
  `id` int(11) NOT NULL,
  `nama` varchar(255) NOT NULL,
  `isi` text NOT NULL,
  `gambar` varchar(255) DEFAULT NULL,
  `created_by` varchar(100) DEFAULT 'Admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `footer`
--

INSERT INTO `footer` (`id`, `nama`, `isi`, `gambar`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'Footer Copyright', 'PT. Digi Tekno Indonesia', NULL, 'Admin', '2026-07-21 03:17:37', '2026-07-21 03:17:37'),
(3, 'Footer Column 1', 'Layanan Kami', NULL, 'Admin', '2026-07-21 03:17:37', '2026-07-21 03:17:37'),
(4, 'Footer Column 2', 'Kontak Kami', NULL, 'Admin', '2026-07-21 03:17:37', '2026-07-21 03:17:37');

-- --------------------------------------------------------

--
-- Table structure for table `footer_columns`
--

CREATE TABLE `footer_columns` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `footer_column` enum('Footer Column 1','Footer Column 2','Footer Column 3','Footer Column 4') DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `footer_columns`
--

INSERT INTO `footer_columns` (`id`, `nama`, `footer_column`, `created_at`, `updated_at`) VALUES
(1, 'Layanan', 'Footer Column 1', '2026-07-22 03:57:47', '2026-07-22 03:57:47'),
(2, 'Kontak', 'Footer Column 2', '2026-07-22 03:57:47', '2026-07-22 03:57:47'),
(3, 'Tentang Kami', 'Footer Column 3', '2026-07-22 03:57:47', '2026-07-22 03:57:47'),
(4, 'Legal', 'Footer Column 4', '2026-07-22 03:57:47', '2026-07-22 03:57:47');

-- --------------------------------------------------------

--
-- Table structure for table `halaman`
--

CREATE TABLE `halaman` (
  `id` int(11) NOT NULL,
  `template_id` int(11) NOT NULL,
  `nama` varchar(150) NOT NULL,
  `slug` varchar(150) NOT NULL,
  `menu` enum('Postingan','Pengaturan Umum') NOT NULL,
  `icon` varchar(100) DEFAULT NULL,
  `urutan` int(11) DEFAULT 0,
  `status` enum('Publish','Draft') NOT NULL DEFAULT 'Draft',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `halaman`
--

INSERT INTO `halaman` (`id`, `template_id`, `nama`, `slug`, `menu`, `icon`, `urutan`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 'Beranda', 'beranda', 'Pengaturan Umum', '', 1, 'Publish', '2026-07-24 08:17:05', '2026-07-29 03:18:40'),
(2, 2, 'FAQ', 'faq', 'Pengaturan Umum', '', 1, 'Publish', '2026-07-24 08:18:30', '2026-08-03 03:06:18'),
(3, 3, 'Footer', 'footer', 'Pengaturan Umum', '', 1, 'Publish', '2026-07-24 08:20:09', '2026-07-30 02:35:33'),
(4, 4, 'Home - Kontak', 'home-kontak', 'Pengaturan Umum', '', 1, 'Publish', '2026-07-24 08:23:12', '2026-07-30 02:32:21'),
(5, 5, 'Home - Kegiatan', 'home-kegiatan', 'Pengaturan Umum', '', 1, 'Publish', '2026-07-24 08:47:34', '2026-07-30 02:32:21'),
(6, 6, 'Home - Mitra', 'home-mitra', 'Pengaturan Umum', '', 1, 'Publish', '2026-07-24 08:48:50', '2026-07-24 08:48:50'),
(7, 7, 'Home - Produk Digi', 'home-produk-digi', 'Pengaturan Umum', '', 1, 'Publish', '2026-07-24 08:49:33', '2026-07-31 08:17:46'),
(8, 8, 'Home - Tentang Digi', 'home-tentang-digi', 'Pengaturan Umum', '', 1, 'Publish', '2026-07-24 08:50:29', '2026-07-31 08:46:06'),
(9, 9, 'Home - Visi Misi', 'home-visi-misi', 'Pengaturan Umum', '', 1, 'Publish', '2026-07-24 08:50:47', '2026-07-31 08:46:06'),
(21, 10, 'Pengaturan Lainnya', 'pengaturan-lainnya', 'Pengaturan Umum', '', 8, 'Publish', '2026-07-30 02:34:02', '2026-07-30 02:34:45'),
(22, 11, 'Blog', 'blog', 'Postingan', '', 2, 'Publish', '2026-07-30 09:24:18', '2026-07-30 09:24:30');

-- --------------------------------------------------------

--
-- Table structure for table `home_kontak`
--

CREATE TABLE `home_kontak` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `isi` text NOT NULL,
  `created_by` varchar(100) DEFAULT 'Admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_kontak`
--

INSERT INTO `home_kontak` (`id`, `nama`, `isi`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'Alamat', 'Summarecon Magna Commercial Blok MD-18, Summarecon', 'Admin', '2026-07-21 03:37:46', '2026-07-21 03:37:46'),
(2, 'Email', 'digiteknoindo@gmail.com', 'Admin', '2026-07-21 03:37:46', '2026-07-21 03:37:46'),
(3, 'No HP', '0859-2410-1807', 'Admin', '2026-07-21 03:37:46', '2026-07-21 03:37:46'),
(4, 'Instagram', 'digiteknoindo', 'Admin', '2026-07-21 03:37:46', '2026-07-21 03:37:46');

-- --------------------------------------------------------

--
-- Table structure for table `home_mitra`
--

CREATE TABLE `home_mitra` (
  `id` int(11) NOT NULL,
  `nama_mitra` varchar(255) NOT NULL,
  `logo` varchar(255) NOT NULL,
  `created_by` varchar(100) DEFAULT 'Admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_mitra`
--

INSERT INTO `home_mitra` (`id`, `nama_mitra`, `logo`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'PT. Japa Indotama', 'japa.png', 'Admin', '2026-07-21 03:57:16', '2026-07-21 03:57:16'),
(2, 'PT. Dwitama Multya Persada', 'dwitama.png', 'Admin', '2026-07-21 03:57:16', '2026-07-21 03:57:16'),
(3, 'PT. Indonesia Chemical Alumina', 'ica.png', 'Admin', '2026-07-21 03:57:16', '2026-07-21 03:57:16'),
(4, 'PT. Katalis Sinergi Indonesia', 'katalis.png', 'Admin', '2026-07-21 03:57:16', '2026-07-21 03:57:16'),
(5, 'PT. Taka Turbomachinery Indonesia', 'taka.png', 'Admin', '2026-07-21 03:57:16', '2026-07-21 03:57:16'),
(6, 'PT. Tamaris Hydro', 'tamaris.png', 'Admin', '2026-07-21 03:57:16', '2026-07-21 03:57:16'),
(7, 'PT. Solusindo Integrata Praetoria', 'solusindo.png', 'Admin', '2026-07-21 03:57:16', '2026-07-21 03:57:16'),
(8, 'PT. PLN Nusantara Power', 'pln.png', 'Admin', '2026-07-21 03:57:16', '2026-07-21 03:57:16');

-- --------------------------------------------------------

--
-- Table structure for table `home_produk`
--

CREATE TABLE `home_produk` (
  `id` int(11) NOT NULL,
  `slogan` varchar(255) DEFAULT NULL,
  `deskripsi` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_produk`
--

INSERT INTO `home_produk` (`id`, `slogan`, `deskripsi`, `created_at`, `updated_at`) VALUES
(1, '', '', '2026-07-21 06:38:53', '2026-07-21 06:38:53');

-- --------------------------------------------------------

--
-- Table structure for table `kegiatan`
--

CREATE TABLE `kegiatan` (
  `id` int(11) NOT NULL,
  `deskripsi` varchar(255) NOT NULL,
  `tipe` enum('Gambar','Video') DEFAULT 'Gambar',
  `tanggal` date NOT NULL,
  `foto` varchar(255) NOT NULL,
  `created_by` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `kegiatan`
--

INSERT INTO `kegiatan` (`id`, `deskripsi`, `tipe`, `tanggal`, `foto`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'Buka Bersama PT. Digi Tekno Indonesia', 'Gambar', '2025-03-23', '1784781996902.jpg', NULL, '2026-07-23 04:03:07', '2026-07-23 04:46:36'),
(2, 'Family Gathering PT. Digi Tekno Indonesia', 'Gambar', '2025-03-23', '1784781987444.jpg', NULL, '2026-07-23 04:03:07', '2026-07-23 04:46:27'),
(3, 'Rafting Bersama Karyawan', 'Gambar', '2025-03-23', '1784781972894.jpg', NULL, '2026-07-23 04:03:07', '2026-07-23 04:46:12'),
(4, 'Foto Bersama Seluruh Tim', 'Gambar', '2025-03-23', '1784781963614.jpg', NULL, '2026-07-23 04:03:07', '2026-07-23 04:46:03'),
(5, 'Outbound & Team Building', 'Gambar', '2025-03-23', '1784781941444.jpg', NULL, '2026-07-23 04:03:07', '2026-07-23 04:45:41');

-- --------------------------------------------------------

--
-- Table structure for table `layanan`
--

CREATE TABLE `layanan` (
  `id` int(11) NOT NULL,
  `judul` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `deskripsi` longtext NOT NULL,
  `gambar` varchar(255) DEFAULT NULL,
  `tipe` enum('Layanan','Layanan Produk') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `dibuat_oleh` varchar(100) NOT NULL DEFAULT 'Admin Digi'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `layanan`
--

INSERT INTO `layanan` (`id`, `judul`, `slug`, `deskripsi`, `gambar`, `tipe`, `created_at`, `updated_at`, `dibuat_oleh`) VALUES
(9, 'tesseseses', 'tesseseses', 'tesss', '1785137908612.png', 'Layanan', '2026-07-27 07:38:28', '2026-07-27 07:38:28', 'Vinn'),
(16, 'tessss', 'tessss', 'tesss', '1785399123723.jpeg', 'Layanan Produk', '2026-07-30 08:12:03', '2026-07-30 08:12:03', 'Vinn'),
(17, 'aaaa', 'aaaa', 'aaaaa', '', 'Layanan Produk', '2026-07-30 09:40:49', '2026-07-30 09:40:49', 'Admin DIGI');

-- --------------------------------------------------------

--
-- Table structure for table `menus`
--

CREATE TABLE `menus` (
  `id` int(11) NOT NULL,
  `nama_menu` varchar(100) NOT NULL,
  `url` varchar(150) NOT NULL,
  `status` enum('Aktif','Nonaktif') DEFAULT 'Aktif',
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `menus`
--

INSERT INTO `menus` (`id`, `nama_menu`, `url`, `status`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'Beranda', '/beranda', 'Aktif', NULL, '2026-07-22 06:17:45', '2026-07-22 06:17:45'),
(2, 'Tentang Digi', '/tentang-digi', 'Aktif', NULL, '2026-07-22 06:17:45', '2026-07-22 06:17:45'),
(3, 'Produk', '/produk', 'Aktif', NULL, '2026-07-22 06:17:45', '2026-07-22 06:17:45'),
(4, 'Layanan', '/layanan', 'Aktif', NULL, '2026-07-22 06:17:45', '2026-07-22 06:17:45'),
(5, 'Mitra', '/mitra', 'Aktif', NULL, '2026-07-22 06:17:45', '2026-07-22 06:17:45'),
(6, 'Kegiatan', '/kegiatan', 'Aktif', NULL, '2026-07-22 06:17:45', '2026-07-22 06:17:45');

-- --------------------------------------------------------

--
-- Table structure for table `page_templates`
--

CREATE TABLE `page_templates` (
  `id` int(11) NOT NULL,
  `code` varchar(100) NOT NULL,
  `page_key` varchar(100) DEFAULT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `icon` varchar(100) DEFAULT NULL,
  `category` enum('Postingan','Pengaturan Umum') NOT NULL,
  `status` enum('Aktif','Nonaktif') DEFAULT 'Aktif',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `section` enum('Setting','Postingan') NOT NULL DEFAULT 'Postingan'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `page_templates`
--

INSERT INTO `page_templates` (`id`, `code`, `page_key`, `name`, `description`, `icon`, `category`, `status`, `created_at`, `updated_at`, `section`) VALUES
(1, 'beranda', 'berandaSetting', 'Beranda', 'Template Beranda', '', 'Pengaturan Umum', 'Aktif', '2026-07-24 08:03:32', '2026-07-24 08:03:32', 'Setting'),
(2, 'faq', 'faqSetting', 'FAQ', 'Template FAQ', '', 'Pengaturan Umum', 'Aktif', '2026-07-24 08:03:32', '2026-07-24 08:03:32', 'Setting'),
(3, 'footer', 'footerSetting', 'Footer', 'Template Footer', '', 'Pengaturan Umum', 'Aktif', '2026-07-24 08:03:32', '2026-07-24 08:03:32', 'Setting'),
(4, 'home-kontak', 'homeKontakSetting', 'Home - Kontak', 'Template Home Kontak', '', 'Pengaturan Umum', 'Aktif', '2026-07-24 08:03:32', '2026-07-24 08:03:32', 'Setting'),
(5, 'home-kegiatan', 'homeKegiatanSetting', 'Home - Kegiatan', 'Template Home Kegiatan', '', 'Pengaturan Umum', 'Aktif', '2026-07-24 08:03:32', '2026-07-24 08:03:32', 'Setting'),
(6, 'home-mitra', 'homeMitraSetting', 'Home - Mitra', 'Template Home Mitra', '', 'Pengaturan Umum', 'Aktif', '2026-07-24 08:03:32', '2026-07-24 08:03:32', 'Setting'),
(7, 'home-produk', 'homeProdukSetting', 'Home - Produk Digi', 'Template Home Produk Digi', '', 'Pengaturan Umum', 'Aktif', '2026-07-24 08:03:32', '2026-07-24 08:06:35', 'Setting'),
(8, 'home-tentang', 'homeTentangDigiSetting', 'Home - Tentang Digi', 'Template Home Tentang Digi', '', 'Pengaturan Umum', 'Aktif', '2026-07-24 08:03:32', '2026-07-24 08:03:32', 'Setting'),
(9, 'home-visimisi', 'homeVisiMisiSetting', 'Home - Visi Misi', 'Template Home Visi Misi', '', 'Pengaturan Umum', 'Aktif', '2026-07-24 08:03:32', '2026-07-24 08:03:32', 'Setting'),
(10, 'pengaturan-lainnya', 'pengaturanLainnya', 'Pengaturan Lainnya', 'Template Pengaturan Lainnya', '', 'Pengaturan Umum', 'Aktif', '2026-07-24 08:03:32', '2026-07-24 08:03:32', 'Setting'),
(11, 'blog', 'blogPage', 'Blog', 'Template Blog', '', 'Postingan', 'Aktif', '2026-07-24 09:31:58', '2026-07-24 09:31:58', 'Postingan'),
(12, 'kegiatan', 'kegiatanPage', 'Kegiatan', 'Template Kegiatan', '', 'Postingan', 'Aktif', '2026-07-24 09:31:58', '2026-07-24 09:31:58', 'Postingan'),
(13, 'produk', 'productsSetting', 'Produk', 'Template Produk', '', 'Postingan', 'Aktif', '2026-07-24 09:31:58', '2026-07-24 09:31:58', 'Postingan'),
(14, 'sertifikat', 'sertifikatPage', 'Sertifikat', 'Template Sertifikat', '', 'Postingan', 'Aktif', '2026-07-24 09:31:58', '2026-07-24 09:31:58', 'Postingan'),
(15, 'karir', 'karirPage', 'Karir', 'Template Karir', '', 'Postingan', 'Aktif', '2026-07-24 09:31:58', '2026-07-24 09:31:58', 'Postingan'),
(16, 'layanan', 'layananPage', 'Layanan', 'Template Layanan', '', 'Postingan', 'Aktif', '2026-07-24 09:31:58', '2026-07-24 09:31:58', 'Postingan'),
(17, 'produk_layanan', 'produkLayananPage', 'Produk Layanan', 'Menu Produk Layanan', NULL, 'Postingan', 'Aktif', '2026-07-27 07:56:22', '2026-07-27 07:56:22', 'Postingan'),
(18, 'semua_postingan', 'semuaPostinganPage', 'Semua Postingan', 'Menampilkan seluruh postingan', 'FaNewspaper', 'Postingan', 'Aktif', '2026-07-28 04:54:11', '2026-07-28 04:54:11', 'Postingan');

-- --------------------------------------------------------

--
-- Table structure for table `page_templates_backup`
--

CREATE TABLE `page_templates_backup` (
  `id` int(11) NOT NULL DEFAULT 0,
  `code` varchar(100) NOT NULL,
  `page_key` varchar(100) DEFAULT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `icon` varchar(100) DEFAULT NULL,
  `category` enum('Postingan','Pengaturan Umum') NOT NULL,
  `status` enum('Aktif','Nonaktif') DEFAULT 'Aktif',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `section` enum('Setting','Postingan') NOT NULL DEFAULT 'Postingan'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `page_templates_backup`
--

INSERT INTO `page_templates_backup` (`id`, `code`, `page_key`, `name`, `description`, `icon`, `category`, `status`, `created_at`, `updated_at`, `section`) VALUES
(1, 'produk', 'productsSetting', 'Produk', 'Template daftar produk', NULL, 'Postingan', 'Aktif', '2026-07-23 08:10:47', '2026-07-24 02:43:19', 'Postingan'),
(2, 'kegiatan', 'kegiatanPage', 'Kegiatan', 'Template kegiatan', NULL, 'Postingan', 'Aktif', '2026-07-23 08:10:47', '2026-07-24 02:43:19', 'Postingan'),
(3, 'sertifikat', 'sertifikatPage', 'Sertifikat', 'Template sertifikat', NULL, 'Postingan', 'Aktif', '2026-07-23 08:10:47', '2026-07-24 02:43:19', 'Postingan'),
(4, 'blog', 'blogPage', 'Blog', 'Template artikel blog', NULL, 'Postingan', 'Aktif', '2026-07-23 08:10:47', '2026-07-24 02:43:19', 'Postingan'),
(5, 'gallery', 'galleryPage', 'Gallery', 'Template gallery', NULL, 'Postingan', 'Aktif', '2026-07-23 08:10:47', '2026-07-24 02:43:19', 'Postingan'),
(6, 'faq', 'faqSetting', 'FAQ', 'Template FAQ', NULL, 'Postingan', 'Aktif', '2026-07-23 08:10:47', '2026-07-24 03:25:47', 'Setting'),
(7, 'karir', 'karirPage', 'Karir', 'Template lowongan kerja', NULL, 'Postingan', 'Aktif', '2026-07-23 08:10:47', '2026-07-24 02:43:19', 'Postingan'),
(8, 'default', NULL, 'Default', 'Template halaman biasa', NULL, 'Pengaturan Umum', 'Aktif', '2026-07-23 08:10:47', '2026-07-23 08:10:47', 'Postingan');

-- --------------------------------------------------------

--
-- Table structure for table `postingan`
--

CREATE TABLE `postingan` (
  `id` int(11) NOT NULL,
  `kategori` varchar(100) NOT NULL,
  `tipe` enum('List','Detail') DEFAULT 'List',
  `diposting_oleh` varchar(100) DEFAULT NULL,
  `judul` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `konten` longtext DEFAULT NULL,
  `konten_pendek` text DEFAULT NULL,
  `gambar` varchar(255) DEFAULT NULL,
  `judul_seo` varchar(255) DEFAULT NULL,
  `deskripsi_seo` text DEFAULT NULL,
  `status` enum('Pending','Publish','Reject') DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `postingan`
--

INSERT INTO `postingan` (`id`, `kategori`, `tipe`, `diposting_oleh`, `judul`, `slug`, `konten`, `konten_pendek`, `gambar`, `judul_seo`, `deskripsi_seo`, `status`, `created_at`, `updated_at`) VALUES
(4, 'Blog', 'List', 'Vinz', 'tes', 'tes', 'tessaaassss', 'tess', '', 'tess', 'tess', 'Publish', '2026-07-29 09:30:25', '2026-07-31 08:47:32');

-- --------------------------------------------------------

--
-- Table structure for table `postingan_menu`
--

CREATE TABLE `postingan_menu` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `page_key` varchar(100) DEFAULT NULL,
  `urutan` int(11) DEFAULT 1,
  `status` enum('Pending','Publish','Reject') NOT NULL DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `postingan_menu`
--

INSERT INTO `postingan_menu` (`id`, `nama`, `slug`, `page_key`, `urutan`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Blog', 'blog', 'blogPage', 1, 'Publish', '2026-07-28 06:27:16', '2026-07-29 06:48:32'),
(2, 'Karir', 'karir', 'karirPage', 2, 'Publish', '2026-07-28 06:27:16', '2026-07-29 06:48:31'),
(3, 'Layanan', 'layanan', 'layananPage', 3, 'Publish', '2026-07-28 06:27:16', '2026-07-29 06:48:31'),
(4, 'Produk', 'produk', 'productsSetting', 4, 'Publish', '2026-07-28 06:27:16', '2026-07-29 06:48:31');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `nama_produk` varchar(255) NOT NULL,
  `deskripsi` text NOT NULL,
  `kelebihan` text NOT NULL,
  `kekurangan` text DEFAULT NULL,
  `gambar` varchar(255) NOT NULL,
  `created_by` varchar(100) DEFAULT 'Admin Digi',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `nama_produk`, `deskripsi`, `kelebihan`, `kekurangan`, `gambar`, `created_by`, `created_at`, `updated_at`) VALUES
(2, 'MIS DIGI (Management Information System Digi)', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis tincidunt tempus leo non porta.', 'lorem ipsum', 'lorem', '1784622392646.png', 'Admin Digi', '2026-07-21 08:26:32', '2026-07-21 08:31:57');

-- --------------------------------------------------------

--
-- Table structure for table `produk_layanan`
--

CREATE TABLE `produk_layanan` (
  `id` int(11) NOT NULL,
  `nama_produk` varchar(255) NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `deskripsi` longtext DEFAULT NULL,
  `layanan_id` int(11) NOT NULL,
  `dibuat_oleh` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `produk_layanan`
--

INSERT INTO `produk_layanan` (`id`, `nama_produk`, `slug`, `deskripsi`, `layanan_id`, `dibuat_oleh`, `created_at`, `updated_at`) VALUES
(7, 'tess', 'tess', 'tess', 16, 'Vinn', '2026-07-30 09:24:49', '2026-07-30 09:24:49');

-- --------------------------------------------------------

--
-- Table structure for table `produk_layanan_gambar`
--

CREATE TABLE `produk_layanan_gambar` (
  `id` int(11) NOT NULL,
  `tools_id` int(11) NOT NULL,
  `gambar` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `produk_layanan_gambar`
--

INSERT INTO `produk_layanan_gambar` (`id`, `tools_id`, `gambar`, `created_at`) VALUES
(9, 7, '1785403489223-692327802.jpeg', '2026-07-30 09:24:49');

-- --------------------------------------------------------

--
-- Table structure for table `produk_layanan_tools`
--

CREATE TABLE `produk_layanan_tools` (
  `id` int(11) NOT NULL,
  `produk_layanan_id` int(11) NOT NULL,
  `nama_tools` varchar(255) NOT NULL,
  `lokasi` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `produk_layanan_tools`
--

INSERT INTO `produk_layanan_tools` (`id`, `produk_layanan_id`, `nama_tools`, `lokasi`, `created_at`, `updated_at`) VALUES
(7, 7, 'tess', 'tess', '2026-07-30 09:24:49', '2026-07-30 09:24:49');

-- --------------------------------------------------------

--
-- Table structure for table `sertifikat`
--

CREATE TABLE `sertifikat` (
  `id` int(11) NOT NULL,
  `nama` varchar(255) NOT NULL,
  `gambar` varchar(255) NOT NULL,
  `created_by` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sertifikat`
--

INSERT INTO `sertifikat` (`id`, `nama`, `gambar`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'Sertfikat ISO', '/uploads/sertifikat/1784776304908.jpg', 'Admin', '2026-07-23 03:11:44', '2026-07-23 03:14:07');

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` int(11) NOT NULL,
  `nama_setting` varchar(100) DEFAULT NULL,
  `isi_setting` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `nama_setting`, `isi_setting`, `created_at`, `updated_at`) VALUES
(1, 'Logo Sidebar', '1785482332116.png', '2026-07-21 08:49:40', '2026-07-31 07:18:52'),
(2, 'Logo Header', 'logo_header.png', '2026-07-21 08:49:40', '2026-07-21 08:49:40'),
(3, 'aaaassssssss', '1785479198369.jpeg', '2026-07-31 06:26:38', '2026-07-31 08:06:57');

-- --------------------------------------------------------

--
-- Table structure for table `social_media`
--

CREATE TABLE `social_media` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `url` varchar(255) NOT NULL,
  `icon` varchar(255) NOT NULL,
  `order_number` int(11) NOT NULL,
  `created_by` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `social_media`
--

INSERT INTO `social_media` (`id`, `nama`, `url`, `icon`, `order_number`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'WhatsApp', 'https://www.whatsapp.com/', '1784774433878.png', 1, 1, '2026-07-23 02:34:10', '2026-07-23 02:40:33'),
(2, 'Instagram', 'https://www.instagram.com/', '1784774445355.png', 2, 1, '2026-07-23 02:34:10', '2026-07-23 02:40:45'),
(3, 'Gmail', 'https://www.gmail.com/', '1784774483032.png', 3, 3, '2026-07-23 02:41:23', '2026-07-23 02:41:23');

-- --------------------------------------------------------

--
-- Table structure for table `submenus`
--

CREATE TABLE `submenus` (
  `id` int(11) NOT NULL,
  `menu_id` int(11) NOT NULL,
  `nama_submenu` varchar(100) NOT NULL,
  `url` varchar(150) NOT NULL,
  `status` enum('Aktif','Nonaktif') DEFAULT 'Aktif',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `submenus`
--

INSERT INTO `submenus` (`id`, `menu_id`, `nama_submenu`, `url`, `status`, `created_at`, `updated_at`) VALUES
(1, 2, 'Sertifikasi', '/sertifikasi', 'Aktif', '2026-07-22 06:17:49', '2026-07-22 06:17:49'),
(2, 2, 'Visi Misi', '/visi-misi', 'Aktif', '2026-07-22 06:17:49', '2026-07-22 06:17:49');

-- --------------------------------------------------------

--
-- Table structure for table `tipe_postingan`
--

CREATE TABLE `tipe_postingan` (
  `id` int(11) NOT NULL,
  `tipe` varchar(100) NOT NULL,
  `menu` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tipe_postingan`
--

INSERT INTO `tipe_postingan` (`id`, `tipe`, `menu`, `created_at`, `updated_at`) VALUES
(2, 'List', 'Beranda', '2026-07-30 03:15:48', '2026-07-30 03:21:59');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `nama` varchar(150) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `role` enum('admin','user') DEFAULT 'admin'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `nama`, `email`, `phone`, `photo`, `role`) VALUES
(1, 'admin', 'admin123', 'Admin DIGI', 'admindigi@gmail.com', '087693488756', '1784690512030.png', 'admin'),
(3, 'Vinz', 'admin123', 'Vinn', 'tes', 'tes', '1784690221354.jpg', 'user');

-- --------------------------------------------------------

--
-- Table structure for table `visitors`
--

CREATE TABLE `visitors` (
  `id` int(11) NOT NULL,
  `ip_address` varchar(100) DEFAULT NULL,
  `page` varchar(100) DEFAULT NULL,
  `browser` varchar(100) DEFAULT NULL,
  `os` varchar(100) DEFAULT NULL,
  `device` varchar(100) DEFAULT NULL,
  `visited_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `visitors`
--

INSERT INTO `visitors` (`id`, `ip_address`, `page`, `browser`, `os`, `device`, `visited_at`) VALUES
(1, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:29:56'),
(2, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:29:56'),
(3, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:29:58'),
(4, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:29:58'),
(5, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:29:59'),
(6, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:29:59'),
(7, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:30:00'),
(8, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:30:00'),
(9, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:30:01'),
(10, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:30:01'),
(11, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:30:02'),
(12, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:30:02'),
(13, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:31:06'),
(14, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:31:07'),
(15, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:31:08'),
(16, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:31:09'),
(17, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:36:21'),
(18, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:36:25'),
(19, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:36:28'),
(20, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:43:28'),
(21, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:43:38'),
(22, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:43:59'),
(23, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:45:48'),
(24, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:45:51'),
(25, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:50:13'),
(26, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:55:52'),
(27, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:57:35'),
(28, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 06:58:03'),
(29, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:02:16'),
(30, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:02:39'),
(31, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:03:04'),
(32, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:03:18'),
(33, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:03:48'),
(34, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:11:07'),
(35, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:16:37'),
(36, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:17:01'),
(37, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:24:24'),
(38, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:25:09'),
(39, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:25:14'),
(40, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:26:48'),
(41, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:26:55'),
(42, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:28:55'),
(43, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:29:01'),
(44, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:39:54'),
(45, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:42:37'),
(46, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:59:36'),
(47, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 07:59:43'),
(48, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 08:11:03'),
(49, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 08:12:36'),
(50, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 08:14:01'),
(51, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 08:15:04'),
(52, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 08:18:55'),
(53, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 08:27:24'),
(54, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 08:45:31'),
(55, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 08:45:33'),
(56, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:06:42'),
(57, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:09:10'),
(58, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:24:07'),
(59, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:25:33'),
(60, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:25:55'),
(61, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:25:56'),
(62, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:26:10'),
(63, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:26:11'),
(64, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:26:12'),
(65, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:44:12'),
(66, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:44:13'),
(67, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:49:06'),
(68, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-20 09:56:30'),
(69, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 01:32:47'),
(70, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 01:33:16'),
(71, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 01:46:27'),
(72, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 01:49:44'),
(73, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 01:51:26'),
(74, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 01:51:32'),
(75, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 01:51:37'),
(76, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 01:58:58'),
(77, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 02:06:58'),
(78, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 02:09:22'),
(79, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 02:12:18'),
(80, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 02:26:55'),
(81, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 02:33:05'),
(82, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 02:35:38'),
(83, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 02:37:47'),
(84, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 02:39:59'),
(85, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 02:43:34'),
(86, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 02:49:59'),
(87, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 03:00:15'),
(88, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 03:10:21'),
(89, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 03:12:26'),
(90, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 03:20:21'),
(91, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 03:20:54'),
(92, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 03:21:40'),
(93, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 03:31:39'),
(94, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 04:07:33'),
(95, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 04:15:55'),
(96, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 04:17:59'),
(97, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 04:22:07'),
(98, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 04:22:32'),
(99, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 04:29:02'),
(100, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 04:29:16'),
(101, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 04:30:42'),
(102, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 04:43:19'),
(103, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 05:23:05'),
(104, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 06:08:03'),
(105, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 06:26:24'),
(106, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 06:50:06'),
(107, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 07:01:36'),
(108, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 07:24:38'),
(109, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 07:25:35'),
(110, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 07:30:17'),
(111, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 07:41:15'),
(112, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 07:41:21'),
(113, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 07:43:22'),
(114, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 08:10:51'),
(115, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 08:45:44'),
(116, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 08:57:21'),
(117, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 09:26:49'),
(118, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 09:28:44'),
(119, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 09:31:39'),
(120, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 09:38:10'),
(121, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-21 12:13:48'),
(122, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 01:31:03'),
(123, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 01:34:01'),
(124, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 01:52:52'),
(125, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 01:53:03'),
(126, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 01:53:14'),
(127, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 02:05:01'),
(128, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 02:05:15'),
(129, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 02:15:45'),
(130, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 02:15:57'),
(131, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 02:22:29'),
(132, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 02:26:01'),
(133, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 02:26:13'),
(134, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 02:34:05'),
(135, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 02:39:59'),
(136, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 02:41:42'),
(137, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 03:17:12'),
(138, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 03:17:22'),
(139, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 03:22:01'),
(140, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 03:22:14'),
(141, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 03:51:15'),
(142, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 03:51:41'),
(143, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 04:03:40'),
(144, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 04:07:50'),
(145, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 04:23:04'),
(146, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 04:34:15'),
(147, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 04:37:40'),
(148, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 04:37:46'),
(149, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 04:45:32'),
(150, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 05:32:22'),
(151, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 05:35:26'),
(152, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 05:43:49'),
(153, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 06:15:33'),
(154, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 06:21:19'),
(155, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 06:53:24'),
(156, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 07:21:08'),
(157, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 07:26:32'),
(158, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 07:57:34'),
(159, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 08:04:54'),
(160, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 08:10:44'),
(161, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 08:11:22'),
(162, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 08:12:30'),
(163, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 08:33:24'),
(164, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 08:38:17'),
(165, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 08:59:34'),
(166, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 09:12:32'),
(167, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 09:23:20'),
(168, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 09:26:44'),
(169, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 09:27:07'),
(170, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 09:36:57'),
(171, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-22 09:38:05'),
(172, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 01:31:14'),
(173, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 01:34:28'),
(174, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 01:57:00'),
(175, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 02:26:36'),
(176, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:03:03'),
(177, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:09:03'),
(178, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:09:40'),
(179, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:12:49'),
(180, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:13:02'),
(181, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:13:04'),
(182, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:13:53'),
(183, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:24:18'),
(184, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:41:16'),
(185, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:41:23'),
(186, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 03:41:51'),
(187, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 04:08:43'),
(188, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 04:08:49'),
(189, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 04:10:58'),
(190, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 04:21:23'),
(191, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 04:22:41'),
(192, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 04:31:20'),
(193, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 04:45:04'),
(194, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 05:43:01'),
(195, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 06:14:34'),
(196, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 06:17:24'),
(197, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 06:19:43'),
(198, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 06:20:43'),
(199, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 07:05:26'),
(200, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 07:05:45'),
(201, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 07:53:51'),
(202, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 07:54:10'),
(203, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 07:54:20'),
(204, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 07:55:59'),
(205, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 07:56:25'),
(206, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 08:04:33'),
(207, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 08:46:20'),
(208, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 09:02:50'),
(209, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 09:10:23'),
(210, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 09:22:36'),
(211, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 09:23:53'),
(212, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 09:25:07'),
(213, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 09:25:21'),
(214, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 09:40:28'),
(215, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 09:40:45'),
(216, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-23 09:44:25'),
(217, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 01:39:02'),
(218, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 02:37:39'),
(219, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 02:47:55'),
(220, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 02:56:14'),
(221, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:04:08'),
(222, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:05:27'),
(223, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:18:10'),
(224, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:26:09'),
(225, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:27:50'),
(226, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:32:00'),
(227, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:32:27'),
(228, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:37:54'),
(229, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:38:48'),
(230, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:39:17'),
(231, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 03:58:48'),
(232, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 04:28:26'),
(233, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 04:37:19'),
(234, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 04:48:31'),
(235, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 06:04:45'),
(236, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 06:26:11'),
(237, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 07:15:16'),
(238, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 07:25:00'),
(239, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 07:25:12'),
(240, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 07:43:09'),
(241, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 07:45:18'),
(242, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 07:48:33'),
(243, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:06:15'),
(244, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:16:37'),
(245, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:17:08'),
(246, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:18:34'),
(247, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:20:11'),
(248, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:23:16'),
(249, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:46:43'),
(250, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:47:37'),
(251, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:48:51'),
(252, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:49:36'),
(253, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:50:52'),
(254, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:51:17'),
(255, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 08:51:40'),
(256, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 09:24:08'),
(257, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 09:27:24'),
(258, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 09:32:07'),
(259, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 09:32:34'),
(260, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-24 09:33:50'),
(261, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 01:44:30'),
(262, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 01:45:57'),
(263, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 02:59:33'),
(264, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 03:41:20'),
(265, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 04:11:49'),
(266, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 04:13:00'),
(267, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 04:19:12'),
(268, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 04:28:48'),
(269, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 04:46:02'),
(270, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 04:53:43'),
(271, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 05:21:05'),
(272, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:04:14'),
(273, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:15:28'),
(274, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:22:34'),
(275, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:23:58'),
(276, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:24:13'),
(277, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:27:42'),
(278, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:28:44'),
(279, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:29:04'),
(280, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:31:05'),
(281, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:31:54'),
(282, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:32:36'),
(283, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 06:47:19'),
(284, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 07:31:40'),
(285, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 07:36:23'),
(286, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 07:56:35'),
(287, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 07:57:04'),
(288, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 08:03:04'),
(289, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 08:08:04'),
(290, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 08:08:18');
INSERT INTO `visitors` (`id`, `ip_address`, `page`, `browser`, `os`, `device`, `visited_at`) VALUES
(291, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 08:27:39'),
(292, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 08:47:04'),
(293, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 08:52:34'),
(294, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 08:56:09'),
(295, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 09:06:18'),
(296, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 09:06:42'),
(297, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 09:07:04'),
(298, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 09:09:38'),
(299, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-27 09:38:01'),
(300, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 01:33:07'),
(301, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 01:42:37'),
(302, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 02:08:30'),
(303, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 02:26:29'),
(304, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 02:29:33'),
(305, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 02:43:23'),
(306, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 02:53:27'),
(307, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 03:03:15'),
(308, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 03:15:19'),
(309, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 03:18:20'),
(310, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 04:35:56'),
(311, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 05:16:45'),
(312, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 05:58:04'),
(313, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 06:01:56'),
(314, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 06:42:03'),
(315, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 06:46:41'),
(316, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 06:47:20'),
(317, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 07:08:43'),
(318, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 07:25:10'),
(319, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 07:31:11'),
(320, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 07:44:56'),
(321, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 07:46:39'),
(322, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 08:24:30'),
(323, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 08:52:09'),
(324, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 08:53:27'),
(325, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 09:15:33'),
(326, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 09:16:26'),
(327, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 09:17:18'),
(328, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 09:18:13'),
(329, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 09:37:31'),
(330, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-28 09:41:45'),
(331, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 01:36:27'),
(332, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 01:40:08'),
(333, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 01:40:19'),
(334, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 01:58:21'),
(335, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 02:20:49'),
(336, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 02:23:08'),
(337, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 02:39:51'),
(338, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 03:04:51'),
(339, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 03:38:58'),
(340, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 03:43:57'),
(341, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 03:59:03'),
(342, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:09:43'),
(343, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:09:59'),
(344, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:10:52'),
(345, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:12:31'),
(346, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:15:36'),
(347, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:16:00'),
(348, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:16:26'),
(349, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:17:34'),
(350, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:17:52'),
(351, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:18:10'),
(352, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:18:40'),
(353, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:18:47'),
(354, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:34:52'),
(355, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:36:53'),
(356, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 04:48:57'),
(357, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:02:39'),
(358, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:09:23'),
(359, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:09:36'),
(360, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:13:50'),
(361, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:17:27'),
(362, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:20:24'),
(363, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:38:55'),
(364, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:39:10'),
(365, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:39:30'),
(366, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:40:02'),
(367, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:46:52'),
(368, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:47:05'),
(369, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:47:40'),
(370, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:48:18'),
(371, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:48:33'),
(372, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 06:50:02'),
(373, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 07:22:20'),
(374, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 07:55:04'),
(375, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 08:18:11'),
(376, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 08:31:51'),
(377, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 08:59:36'),
(378, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 09:07:59'),
(379, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 09:08:12'),
(380, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 09:29:15'),
(381, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 09:29:44'),
(382, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 09:31:09'),
(383, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 09:45:41'),
(384, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 09:45:56'),
(385, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-29 09:46:09'),
(386, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 01:39:44'),
(387, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 01:39:56'),
(388, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:00:51'),
(389, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:01:05'),
(390, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:28:53'),
(391, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:32:09'),
(392, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:32:22'),
(393, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:32:52'),
(394, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:33:35'),
(395, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:34:04'),
(396, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:34:08'),
(397, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:34:46'),
(398, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:35:17'),
(399, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:35:34'),
(400, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:57:03'),
(401, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 02:57:36'),
(402, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 03:07:50'),
(403, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 03:17:45'),
(404, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 03:39:46'),
(405, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 03:40:47'),
(406, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 03:41:40'),
(407, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 04:17:12'),
(408, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 04:18:21'),
(409, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 04:41:55'),
(410, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 05:12:42'),
(411, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 05:34:03'),
(412, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 06:03:06'),
(413, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 06:10:06'),
(414, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 06:11:33'),
(415, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 06:15:34'),
(416, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 07:03:03'),
(417, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 08:32:25'),
(418, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 08:48:33'),
(419, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 08:59:23'),
(420, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:24:20'),
(421, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:24:32'),
(422, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:31:49'),
(423, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:34:43'),
(424, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:36:14'),
(425, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:36:18'),
(426, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:38:45'),
(427, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:40:10'),
(428, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:40:26'),
(429, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:40:39'),
(430, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:41:00'),
(431, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-30 09:49:03'),
(432, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 01:38:10'),
(433, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 01:38:33'),
(434, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 01:56:08'),
(435, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 01:57:15'),
(436, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:16:27'),
(437, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:16:37'),
(438, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:17:15'),
(439, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:18:10'),
(440, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:18:37'),
(441, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:26:01'),
(442, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:26:02'),
(443, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:26:13'),
(444, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:26:27'),
(445, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:32:48'),
(446, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:39:08'),
(447, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:39:25'),
(448, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:43:42'),
(449, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:47:03'),
(450, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:49:31'),
(451, '::1', 'Dashboard', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Sa', 'Win32', 'Desktop', '2026-07-31 02:49:33');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `aktivitas`
--
ALTER TABLE `aktivitas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cms_sidebar`
--
ALTER TABLE `cms_sidebar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `contact_messages`
--
ALTER TABLE `contact_messages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `faq`
--
ALTER TABLE `faq`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `footer`
--
ALTER TABLE `footer`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `footer_columns`
--
ALTER TABLE `footer_columns`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `halaman`
--
ALTER TABLE `halaman`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD KEY `fk_template` (`template_id`);

--
-- Indexes for table `home_kontak`
--
ALTER TABLE `home_kontak`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_mitra`
--
ALTER TABLE `home_mitra`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_produk`
--
ALTER TABLE `home_produk`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `kegiatan`
--
ALTER TABLE `kegiatan`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `layanan`
--
ALTER TABLE `layanan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `menus`
--
ALTER TABLE `menus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `page_templates`
--
ALTER TABLE `page_templates`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`);

--
-- Indexes for table `postingan`
--
ALTER TABLE `postingan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `postingan_menu`
--
ALTER TABLE `postingan_menu`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `produk_layanan`
--
ALTER TABLE `produk_layanan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_produk_layanan` (`layanan_id`);

--
-- Indexes for table `produk_layanan_gambar`
--
ALTER TABLE `produk_layanan_gambar`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_tools_gambar` (`tools_id`);

--
-- Indexes for table `produk_layanan_tools`
--
ALTER TABLE `produk_layanan_tools`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_produk_tools` (`produk_layanan_id`);

--
-- Indexes for table `sertifikat`
--
ALTER TABLE `sertifikat`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `social_media`
--
ALTER TABLE `social_media`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_social_user` (`created_by`);

--
-- Indexes for table `submenus`
--
ALTER TABLE `submenus`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_menu` (`menu_id`);

--
-- Indexes for table `tipe_postingan`
--
ALTER TABLE `tipe_postingan`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- Indexes for table `visitors`
--
ALTER TABLE `visitors`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `aktivitas`
--
ALTER TABLE `aktivitas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=109;

--
-- AUTO_INCREMENT for table `cms_sidebar`
--
ALTER TABLE `cms_sidebar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `contact_messages`
--
ALTER TABLE `contact_messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `faq`
--
ALTER TABLE `faq`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `footer`
--
ALTER TABLE `footer`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `footer_columns`
--
ALTER TABLE `footer_columns`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `halaman`
--
ALTER TABLE `halaman`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT for table `home_kontak`
--
ALTER TABLE `home_kontak`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `home_mitra`
--
ALTER TABLE `home_mitra`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `kegiatan`
--
ALTER TABLE `kegiatan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `layanan`
--
ALTER TABLE `layanan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `menus`
--
ALTER TABLE `menus`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `page_templates`
--
ALTER TABLE `page_templates`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `postingan`
--
ALTER TABLE `postingan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `postingan_menu`
--
ALTER TABLE `postingan_menu`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `produk_layanan`
--
ALTER TABLE `produk_layanan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `produk_layanan_gambar`
--
ALTER TABLE `produk_layanan_gambar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `produk_layanan_tools`
--
ALTER TABLE `produk_layanan_tools`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `sertifikat`
--
ALTER TABLE `sertifikat`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `social_media`
--
ALTER TABLE `social_media`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `submenus`
--
ALTER TABLE `submenus`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `tipe_postingan`
--
ALTER TABLE `tipe_postingan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `visitors`
--
ALTER TABLE `visitors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=452;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `halaman`
--
ALTER TABLE `halaman`
  ADD CONSTRAINT `fk_template` FOREIGN KEY (`template_id`) REFERENCES `page_templates` (`id`);

--
-- Constraints for table `produk_layanan`
--
ALTER TABLE `produk_layanan`
  ADD CONSTRAINT `fk_produk_layanan` FOREIGN KEY (`layanan_id`) REFERENCES `layanan` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `produk_layanan_gambar`
--
ALTER TABLE `produk_layanan_gambar`
  ADD CONSTRAINT `fk_tools_gambar` FOREIGN KEY (`tools_id`) REFERENCES `produk_layanan_tools` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `produk_layanan_tools`
--
ALTER TABLE `produk_layanan_tools`
  ADD CONSTRAINT `fk_produk_tools` FOREIGN KEY (`produk_layanan_id`) REFERENCES `produk_layanan` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `social_media`
--
ALTER TABLE `social_media`
  ADD CONSTRAINT `fk_social_user` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `submenus`
--
ALTER TABLE `submenus`
  ADD CONSTRAINT `fk_menu` FOREIGN KEY (`menu_id`) REFERENCES `menus` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
