ALTER TABLE Users
    MODIFY user_name VARCHAR(150) NULL,
    MODIFY gender VARCHAR(32) NOT NULL,
    MODIFY phone VARCHAR(32) NOT NULL,
    ADD COLUMN role ENUM('patient', 'admin') NOT NULL DEFAULT 'patient';
