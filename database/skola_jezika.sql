-- MySQL dump 10.13  Distrib 8.0.18, for Win64 (x86_64)
--
-- Host: localhost    Database: skola_jezika
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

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
-- Table structure for table `gradovi`
--

DROP TABLE IF EXISTS `gradovi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `gradovi` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `naziv` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `gradovi`
--

LOCK TABLES `gradovi` WRITE;
/*!40000 ALTER TABLE `gradovi` DISABLE KEYS */;
INSERT INTO `gradovi` VALUES (1,'Beograd'),(2,'Novi Sad'),(3,'Niš'),(4,'Valjevo');
/*!40000 ALTER TABLE `gradovi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jezici`
--

DROP TABLE IF EXISTS `jezici`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jezici` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `naziv` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jezici`
--

LOCK TABLES `jezici` WRITE;
/*!40000 ALTER TABLE `jezici` DISABLE KEYS */;
INSERT INTO `jezici` VALUES (1,'engleski'),(2,'francuski'),(3,'ruski'),(4,'nemački'),(5,'španski');
/*!40000 ALTER TABLE `jezici` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `kursevi`
--

DROP TABLE IF EXISTS `kursevi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `kursevi` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `cena` double NOT NULL,
  `naziv` varchar(255) DEFAULT NULL,
  `online` bit(1) DEFAULT NULL,
  `trajanje_u_nedeljama` int(11) DEFAULT NULL,
  `jezik_id` bigint(20) NOT NULL,
  `maks_polaznika` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKt3ujhn64red0q7xaqq9f5xo0r` (`jezik_id`),
  CONSTRAINT `FKt3ujhn64red0q7xaqq9f5xo0r` FOREIGN KEY (`jezik_id`) REFERENCES `jezici` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kursevi`
--

LOCK TABLES `kursevi` WRITE;
/*!40000 ALTER TABLE `kursevi` DISABLE KEYS */;
INSERT INTO `kursevi` VALUES (1,15000,'Engleski jezik za početnike (A2)',_binary '\0',4,1,20),(3,35000,'Engleski - napredni nivo (C1)',_binary '',10,1,10),(4,25000,'Francuski B2 - Srednji nivo',_binary '',12,2,15),(5,42000,'Francuski C1 - Napredni nivo',_binary '\0',12,2,5),(6,27000,'Intenzivni nemački za početnike (A1)',_binary '\0',8,4,5),(7,33000,'Poslovni nemački B2',_binary '\0',10,4,15),(9,15000,'Brzi španski za turiste (A1)',_binary '',4,5,20),(11,55000,'Srednji španski kroz kulturu i film (B1)',_binary '\0',16,5,30),(12,28000,'Intenzivni konverzacijski ruski (B1)',_binary '\0',7,3,12),(15,13232,'lalalalal nemacki a1',_binary '\0',3,4,3),(18,5,'engleski za bebe a1',_binary '',4,1,4),(20,10000,'Ruski proba (A1)',_binary '',1,3,5);
/*!40000 ALTER TABLE `kursevi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `profesor_sertifikat`
--

DROP TABLE IF EXISTS `profesor_sertifikat`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `profesor_sertifikat` (
  `profesor_id` bigint(20) NOT NULL,
  `sertifikat_id` bigint(20) NOT NULL,
  KEY `FKjxje6207d4d456tlu9bwibgvu` (`sertifikat_id`),
  KEY `FKp90921uib1fqgp6djhigltboj` (`profesor_id`),
  CONSTRAINT `FKjxje6207d4d456tlu9bwibgvu` FOREIGN KEY (`sertifikat_id`) REFERENCES `sertifikati` (`id`),
  CONSTRAINT `FKp90921uib1fqgp6djhigltboj` FOREIGN KEY (`profesor_id`) REFERENCES `profesori` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `profesor_sertifikat`
--

LOCK TABLES `profesor_sertifikat` WRITE;
/*!40000 ALTER TABLE `profesor_sertifikat` DISABLE KEYS */;
INSERT INTO `profesor_sertifikat` VALUES (1,2),(1,3),(2,4),(2,7),(3,5),(4,7),(4,8),(5,2),(6,3),(6,7),(8,6),(8,4),(9,5),(9,2),(10,3),(10,9),(7,2),(7,9);
/*!40000 ALTER TABLE `profesor_sertifikat` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `profesori`
--

DROP TABLE IF EXISTS `profesori`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `profesori` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `ime` varchar(255) DEFAULT NULL,
  `korisnicko_ime` varchar(255) DEFAULT NULL,
  `lozinka` varchar(255) DEFAULT NULL,
  `prezime` varchar(255) DEFAULT NULL,
  `uloga` enum('STUDENT','PROFESOR') DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_5upfumfvmau5wcdc35ea0s73r` (`korisnicko_ime`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `profesori`
--

LOCK TABLES `profesori` WRITE;
/*!40000 ALTER TABLE `profesori` DISABLE KEYS */;
INSERT INTO `profesori` VALUES (1,'Milica','milica@gmail.com','milica','Petrović','PROFESOR'),(2,'Tijana','tijana@gmail.com','tijana',' Ivšić','PROFESOR'),(3,'Jelena','jelena_profesor','$2a$10$Cq2tSMj/TnW/d7lrFa5Lz.XDzlMfmRbPM8Usl48iCILG0NebdqvqG','Markovic','PROFESOR'),(4,'Milica','milica_profesor','$2a$10$AbgcjEf9ek92cEYse2TiaOQq0QqCpKhW239vkwfUfO1KB4A2vQS.6','Petrovic','PROFESOR'),(5,'Nikola','nikola_profesor','$2a$10$Rh5RIN0g0o8j6h9tWbW2s.ivOQbU0MR2BB.usXom1mqtzPVVX4ttC','Jovanovic','PROFESOR'),(6,'Dusan','dušan_profesor','$2a$10$cFXJPMSB3L.UNJis9yKZnuU/vTHZoJKVVmuAtGbP0gaFYF16UUPkO','Tadic','PROFESOR'),(7,'Anja','anja_profesor','$2a$10$RAvMSQPLeiQOONLCkKUi3.D33fMvDuwEi57zme/E3JZXfdIAh3qnG','Perovic','PROFESOR'),(8,'Marija','marija_profesor','$2a$10$I66YGp9dim8WFUw0lr2J6emPrKlpAvk3V3IBDnufgfLnMVEe6Apie','Ilic','PROFESOR'),(9,'Stefan','stefan_profesor','$2a$10$jeYHjeinWWXwGYUiz9b7/ePE5XeFzLIc8kHGqAuECEnO6OfOVVhqS','Simic','PROFESOR'),(10,'Ivana','ivana_profesor','$2a$10$bH6X0iftmFOXszMpTtqJnufp/1tKb99/Ie7LuOk/6l1uZNfXzvREW','Nikolic','PROFESOR');
/*!40000 ALTER TABLE `profesori` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sertifikati`
--

DROP TABLE IF EXISTS `sertifikati`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sertifikati` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `naziv` varchar(255) DEFAULT NULL,
  `jezik_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_sertifikat_jezik` (`jezik_id`),
  CONSTRAINT `fk_sertifikat_jezik` FOREIGN KEY (`jezik_id`) REFERENCES `jezici` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sertifikati`
--

LOCK TABLES `sertifikati` WRITE;
/*!40000 ALTER TABLE `sertifikati` DISABLE KEYS */;
INSERT INTO `sertifikati` VALUES (2,'IELTS C1 (engleski jezik)',1),(3,'DELF B2 (francuski jezik)',2),(4,'Goethe-Zertifikat C1 (nemački jezik)',4),(5,'Cambridge English: First (FCE) - B2 (engleski jezik)',1),(6,'Goethe-Zertifikat B2 (nemački jezik)',4),(7,'DELE C1 (španski jezik)',5),(8,'DALF C1 (Diplôme approfondi de langue française) (francuski jezik)',2),(9,'Sertifikat Instituta Puškin (Сертификат Института Пушкина) (ruski jezik)',3);
/*!40000 ALTER TABLE `sertifikati` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `stavke_upisa`
--

DROP TABLE IF EXISTS `stavke_upisa`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `stavke_upisa` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `upis_id` bigint(20) NOT NULL,
  `status` enum('PRIJAVLJEN','AKTIVAN','ZAVRSEN') DEFAULT NULL,
  `termin_kursa_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKjrrix7jdpvow4dphhaxne1ohx` (`upis_id`),
  KEY `FK6rsv1rb04tij80ycoxaim2fn9` (`termin_kursa_id`),
  CONSTRAINT `FK6rsv1rb04tij80ycoxaim2fn9` FOREIGN KEY (`termin_kursa_id`) REFERENCES `termin_kursa` (`id`),
  CONSTRAINT `FKjrrix7jdpvow4dphhaxne1ohx` FOREIGN KEY (`upis_id`) REFERENCES `upisi` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `stavke_upisa`
--

LOCK TABLES `stavke_upisa` WRITE;
/*!40000 ALTER TABLE `stavke_upisa` DISABLE KEYS */;
INSERT INTO `stavke_upisa` VALUES (1,1,'PRIJAVLJEN',10),(4,4,'AKTIVAN',1),(7,7,'AKTIVAN',4),(8,8,'AKTIVAN',8),(9,8,'PRIJAVLJEN',10),(10,8,'AKTIVAN',1),(11,8,'PRIJAVLJEN',12),(12,8,'PRIJAVLJEN',2),(14,10,'AKTIVAN',9),(15,11,'ZAVRSEN',20),(16,12,'PRIJAVLJEN',23);
/*!40000 ALTER TABLE `stavke_upisa` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `studenti`
--

DROP TABLE IF EXISTS `studenti`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `studenti` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `ime` varchar(255) DEFAULT NULL,
  `korisnicko_ime` varchar(255) DEFAULT NULL,
  `lozinka` varchar(255) DEFAULT NULL,
  `prezime` varchar(255) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `grad_id` bigint(20) DEFAULT NULL,
  `uloga` enum('STUDENT','PROFESOR') DEFAULT NULL,
  `enabled` tinyint(1) DEFAULT 0,
  `verification_token` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_oi2rbx3kk3di0kr54pntonaub` (`korisnicko_ime`),
  UNIQUE KEY `email` (`email`),
  KEY `FK6mkhyqqprhvge74h3610m9ekj` (`grad_id`),
  CONSTRAINT `FK6mkhyqqprhvge74h3610m9ekj` FOREIGN KEY (`grad_id`) REFERENCES `gradovi` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `studenti`
--

LOCK TABLES `studenti` WRITE;
/*!40000 ALTER TABLE `studenti` DISABLE KEYS */;
INSERT INTO `studenti` VALUES (6,'Mila','mila','$2a$10$yOPEjT9BfTaB5LKkCKpcYuxkFqgluvK/5o2myrXTOfI6U.JYeQV3m','Perovic','mila@gmail.com',NULL,'STUDENT',0,NULL),(7,'Teodora','teodora','$2a$10$8K6ZAlbYQ53WsL6FolaNE.0w50GJA9WuoaZ6aubTwdjHlTpexdOBS','Todorovic','teodora@gmail.com',4,'STUDENT',1,NULL),(8,'Sara','sara','$2a$10$NsDdrz4qoV/DdkrNRHvAw.Mlh14uXpXhFc3nsHIo/viZBQPGT9k7C','Saric','sara@gmail.com',NULL,'STUDENT',1,NULL),(9,'Aleksandra','aleksandra','$2a$10$K7kslZSdjl4MXcGI0Fg8gOt22cFJT9ZRJW/hRjD1XHW9KJK2kMUny','Tomovic','aleksandra@gmail.com',NULL,'STUDENT',1,NULL),(10,'Iva','iva','$2a$10$Gd/w5CEsao.oDziQT56b2euIHHhPMKyakj2uuA9dnPNeO0BWk4mtW','Peric','iva@gmail.com',NULL,'STUDENT',1,NULL),(11,'Tara','tara','$2a$10$rBpEFsSKcLUcLiOeitWts.qw8XAezRaUYAh471gol1E7gMOVe5yIK','Rasovic','tara@gmail.com',NULL,'STUDENT',1,NULL);
/*!40000 ALTER TABLE `studenti` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `termin_kursa`
--

DROP TABLE IF EXISTS `termin_kursa`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `termin_kursa` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `datum_pocetka` date DEFAULT NULL,
  `kurs_id` bigint(20) NOT NULL,
  `profesor_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKt0grl99o623rltx0qysmkn2me` (`kurs_id`),
  KEY `FKabudx7ve1ilj8pfrqi488pcsg` (`profesor_id`),
  CONSTRAINT `FKabudx7ve1ilj8pfrqi488pcsg` FOREIGN KEY (`profesor_id`) REFERENCES `profesori` (`id`),
  CONSTRAINT `FKt0grl99o623rltx0qysmkn2me` FOREIGN KEY (`kurs_id`) REFERENCES `kursevi` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `termin_kursa`
--

LOCK TABLES `termin_kursa` WRITE;
/*!40000 ALTER TABLE `termin_kursa` DISABLE KEYS */;
INSERT INTO `termin_kursa` VALUES (1,'2026-05-31',1,3),(2,'2026-06-07',1,4),(3,'2026-06-01',4,6),(4,'2026-05-15',5,4),(5,'2026-06-01',7,8),(6,'2026-05-08',7,2),(7,'2026-06-09',6,8),(8,'2026-05-15',9,6),(9,'2026-05-06',11,2),(10,'2026-06-07',12,10),(11,'2026-06-07',3,5),(12,'2026-06-10',3,9),(13,'2026-06-30',3,7),(14,'2026-06-01',5,4),(17,'2026-05-31',15,2),(20,'2026-05-13',20,10),(21,'2026-06-17',4,1),(22,'2026-06-19',3,7),(23,'2026-06-13',9,6),(24,'2026-06-25',7,2),(25,'2026-06-30',12,10),(26,'2026-06-12',5,1),(27,'2026-12-31',4,4),(28,'2027-03-24',11,2),(29,'2027-05-10',7,8),(30,'2027-04-26',1,1);
/*!40000 ALTER TABLE `termin_kursa` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `upisi`
--

DROP TABLE IF EXISTS `upisi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `upisi` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `datum_upisa` date DEFAULT NULL,
  `student_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKpneef4yvj6ucjmh5fl91jupj8` (`student_id`),
  CONSTRAINT `FKpneef4yvj6ucjmh5fl91jupj8` FOREIGN KEY (`student_id`) REFERENCES `studenti` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `upisi`
--

LOCK TABLES `upisi` WRITE;
/*!40000 ALTER TABLE `upisi` DISABLE KEYS */;
INSERT INTO `upisi` VALUES (1,'2026-05-30',7),(3,'2026-06-01',7),(4,'2026-06-01',7),(5,'2026-06-01',9),(6,'2026-06-01',10),(7,'2026-06-02',9),(8,'2026-06-02',8),(9,'2026-06-02',8),(10,'2026-06-02',11),(11,'2026-06-03',8),(12,'2026-06-03',8);
/*!40000 ALTER TABLE `upisi` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-01 17:08:18
