ALTER TABLE Patients
    MODIFY patient_status ENUM('impatient', 'inpatient', 'outpatient', 'emergency');

UPDATE Patients
SET patient_status = 'inpatient'
WHERE patient_status = 'impatient';

ALTER TABLE Patients
    MODIFY patient_status ENUM('inpatient', 'outpatient', 'emergency');
