CREATE DATABASE IF NOT EXISTS kwavonza_cottage_hospital;
USE kwavonza_cottage_hospital;

CREATE TABLE Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    user_name VARCHAR(150) NOT NULL,
    email_address VARCHAR(150) NOT NULL UNIQUE,
    gender VARCHAR(8) NOT NULL,
    phone VARCHAR(10) NOT NULL,
    hash_password VARCHAR(255) NOT NULL,
    date_of_birth DATE NOT NULL
);


CREATE TABLE Appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_name VARCHAR(120) NOT NULL,
    phone VARCHAR(10) NOT NULL,
    email_address VARCHAR(150) NOT NULL UNIQUE,
    services ENUM("General consultation", "Cardiology", "Pediatrics", "Orthopedics", "Diagonistic & Lab" ) DEFAULT "General consultation",
    appointment_date DATE NOT NULL,  
    appointment_time VARCHAR(20) NOT NULL,
    notes TEXT
);


CREATE TABLE Contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email_address VARCHAR(150) NOT NULL,
    subject_note VARCHAR(120) NOT NULL,
    message_note TEXT NOT NULL
);


CREATE TABLE Patients (
    id VARCHAR(5) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    department ENUM("General consultation", "Cardiology", "Pediatrics", "Orthopedics", "Diagonistic & Lab" ) DEFAULT "General consultation",
    assigned_doctor VARCHAR(120) NOT NULL,
    patient_status ENUM("impatient", "outpatient", "emergency")
);