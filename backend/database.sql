-- สร้างฐานข้อมูลใหม่ (หากยังไม่มี)
CREATE DATABASE IF NOT EXISTS `massage_booking` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- เลือกใช้ฐานข้อมูลที่สร้างขึ้น
USE `massage_booking`;

-- สร้างตาราง users สำหรับเก็บข้อมูลสมาชิก
CREATE TABLE IF NOT EXISTS `users` (
  `id` varchar(50) NOT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `fullName` varchar(100) NOT NULL,
  `role` varchar(20) DEFAULT 'user',
  `createdAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username_unique` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- สร้างตาราง bookings สำหรับเก็บข้อมูลการจอง
CREATE TABLE IF NOT EXISTS `bookings` (
  `id` varchar(50) NOT NULL,
  `userId` varchar(50) NOT NULL,
  `customerName` varchar(100) NOT NULL,
  `date` date NOT NULL,
  `time` varchar(10) NOT NULL,
  `duration` int NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `slipImage` varchar(255) NOT NULL,
  `status` varchar(50) DEFAULT 'รอรับบริการ',
  `createdAt` bigint NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Server will create the therapists table automatically if it doesn't exist, but here is the schema
CREATE TABLE IF NOT EXISTS `therapists` (
  `id` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  `specialty` varchar(100) NOT NULL,
  `experience` varchar(100) NOT NULL,
  `image` varchar(255) NOT NULL,
  `createdAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ข้อมูลจำลองเบื้องต้น (ถ้าต้องการให้มีแอดมินหรือผู้ใช้มาตรฐานตั้งแต่เริ่มต้น สามารถรันคำสั่งด้านล่างได้)
-- INSERT INTO `users` (`id`, `username`, `password`, `fullName`) VALUES ('admin-1', 'admin@example.com', 'admin123', 'Administrator');
