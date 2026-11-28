-- MySQL dump 10.13  Distrib 8.4.0, for macos13.2 (arm64)
--
-- Host: localhost    Database: petacs_db
-- ------------------------------------------------------
-- Server version	9.6.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `anomaly_reports`
--

DROP TABLE IF EXISTS `anomaly_reports`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `anomaly_reports` (
  `reportId` int NOT NULL AUTO_INCREMENT,
  `projectId` int NOT NULL,
  `submittedByUserId` int NOT NULL,
  `reportType` enum('Overpricing','Ghost Project','Unfinished Work','Suspicious Transfer') NOT NULL,
  `description` text NOT NULL,
  `investigationStatus` enum('Pending','Under COA Review','Escalated to Ombudsman','Dismissed') NOT NULL DEFAULT 'Pending',
  `dateSubmitted` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`reportId`),
  KEY `FK_5885f9eec433b7efd32735bc6fc` (`projectId`),
  KEY `FK_7041476b05bd4d2e34c28f9d240` (`submittedByUserId`),
  CONSTRAINT `FK_5885f9eec433b7efd32735bc6fc` FOREIGN KEY (`projectId`) REFERENCES `projects` (`projectId`) ON DELETE CASCADE,
  CONSTRAINT `FK_7041476b05bd4d2e34c28f9d240` FOREIGN KEY (`submittedByUserId`) REFERENCES `users` (`userId`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `anomaly_reports`
--

LOCK TABLES `anomaly_reports` WRITE;
/*!40000 ALTER TABLE `anomaly_reports` DISABLE KEYS */;
/*!40000 ALTER TABLE `anomaly_reports` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `delivery_evidence`
--

DROP TABLE IF EXISTS `delivery_evidence`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `delivery_evidence` (
  `evidenceId` int NOT NULL AUTO_INCREMENT,
  `disbursementId` int NOT NULL,
  `uploadedByUserId` int NOT NULL,
  `filePath` varchar(255) NOT NULL,
  `gpsCoordinates` varchar(100) NOT NULL,
  `mediaTimestamp` datetime NOT NULL,
  PRIMARY KEY (`evidenceId`),
  KEY `FK_ca772d8162cbb423de50162291c` (`disbursementId`),
  KEY `FK_4dcd71b11a87b0573d2dab4f7eb` (`uploadedByUserId`),
  CONSTRAINT `FK_4dcd71b11a87b0573d2dab4f7eb` FOREIGN KEY (`uploadedByUserId`) REFERENCES `users` (`userId`) ON DELETE RESTRICT,
  CONSTRAINT `FK_ca772d8162cbb423de50162291c` FOREIGN KEY (`disbursementId`) REFERENCES `disbursements` (`disbursementId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `delivery_evidence`
--

LOCK TABLES `delivery_evidence` WRITE;
/*!40000 ALTER TABLE `delivery_evidence` DISABLE KEYS */;
/*!40000 ALTER TABLE `delivery_evidence` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disbursements`
--

DROP TABLE IF EXISTS `disbursements`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `disbursements` (
  `disbursementId` int NOT NULL AUTO_INCREMENT,
  `projectId` int NOT NULL,
  `vendorId` int NOT NULL,
  `amountReleased` decimal(15,2) NOT NULL,
  `releaseDate` datetime NOT NULL,
  `bankReferenceNumber` varchar(100) NOT NULL,
  PRIMARY KEY (`disbursementId`),
  UNIQUE KEY `IDX_8c8ec5a0ce51b441448d84ac58` (`bankReferenceNumber`),
  KEY `FK_cef836bc3adb56440135b378898` (`projectId`),
  KEY `FK_dd60ab37db9dada3021b47c9d18` (`vendorId`),
  CONSTRAINT `FK_cef836bc3adb56440135b378898` FOREIGN KEY (`projectId`) REFERENCES `projects` (`projectId`) ON DELETE CASCADE,
  CONSTRAINT `FK_dd60ab37db9dada3021b47c9d18` FOREIGN KEY (`vendorId`) REFERENCES `vendors` (`vendorId`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disbursements`
--

LOCK TABLES `disbursements` WRITE;
/*!40000 ALTER TABLE `disbursements` DISABLE KEYS */;
/*!40000 ALTER TABLE `disbursements` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `projects`
--

DROP TABLE IF EXISTS `projects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `projects` (
  `projectId` int NOT NULL AUTO_INCREMENT,
  `projectTitle` varchar(200) NOT NULL,
  `allocatedBudget` decimal(15,2) NOT NULL,
  `locationGps` varchar(100) NOT NULL,
  `status` enum('Bidding','Approved','In-Progress','Completed','Flagged') NOT NULL DEFAULT 'Bidding',
  `createdByUserId` int NOT NULL,
  PRIMARY KEY (`projectId`),
  KEY `FK_35d26436e725a499a5af5b41312` (`createdByUserId`),
  CONSTRAINT `FK_35d26436e725a499a5af5b41312` FOREIGN KEY (`createdByUserId`) REFERENCES `users` (`userId`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `projects`
--

LOCK TABLES `projects` WRITE;
/*!40000 ALTER TABLE `projects` DISABLE KEYS */;
/*!40000 ALTER TABLE `projects` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `userId` int NOT NULL AUTO_INCREMENT,
  `fullName` varchar(150) NOT NULL,
  `email` varchar(100) NOT NULL,
  `passwordHash` varchar(255) NOT NULL,
  `userRole` enum('Taxpayer','FinanceOfficer','COA','Ombudsman') NOT NULL DEFAULT 'Taxpayer',
  `governmentId` varchar(50) DEFAULT NULL,
  `dateCreated` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`userId`),
  UNIQUE KEY `IDX_97672ac88f789774dd47f7c8be` (`email`),
  UNIQUE KEY `IDX_0b97ea75624ac5f42939fdd7bd` (`governmentId`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Maria Clara Santos','finance@dpwh.gov.ph','$2b$10$pnHTldQhyjQ3o2lwzQppM.kEmj4l2j3fmvVaUikUXkFX192vq7O8O','FinanceOfficer','DPWH-2026-001','2026-11-23 15:40:49.663668'),(2,'Juan Dela Cruz','juan@gmail.com','$2b$10$GDu8BVSKy8h1y78XRVYVleANOUyDWtYSHvmZHbBkWz9Dr0Io0e/xe','Taxpayer',NULL,'2026-11-23 15:40:49.806079'),(3,'Atty. Jose Rizalino','auditor@coa.gov.ph','$2b$10$n8oXfJYdYfRYNCem0JQIB.L6mJQAeYDTBmBDi0Yp6waytu0.qjiC.','COA','COA-2026-088','2026-11-23 15:40:49.900882');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vendors`
--

DROP TABLE IF EXISTS `vendors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vendors` (
  `vendorId` int NOT NULL AUTO_INCREMENT,
  `taxIdentificationNumber` varchar(20) NOT NULL,
  `businessName` varchar(200) NOT NULL,
  `bankAccountNumber` varchar(30) NOT NULL,
  `complianceStatus` enum('Active','Suspended','Blacklisted') NOT NULL DEFAULT 'Active',
  PRIMARY KEY (`vendorId`),
  UNIQUE KEY `IDX_9330ec7ffeeb28e43f58416441` (`taxIdentificationNumber`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vendors`
--

LOCK TABLES `vendors` WRITE;
/*!40000 ALTER TABLE `vendors` DISABLE KEYS */;
/*!40000 ALTER TABLE `vendors` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-23 15:42:37
