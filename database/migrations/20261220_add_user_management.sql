ALTER TABLE Users
    MODIFY user_name VARCHAR(150) NULL,
    MODIFY gender VARCHAR(32) NOT NULL,
    MODIFY phone VARCHAR(32) NOT NULL;

SET @drop_user_role = (
    SELECT IF(
        COUNT(*) > 0,
        'ALTER TABLE Users DROP COLUMN role',
        'SELECT 1'
    )
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'Users'
      AND COLUMN_NAME = 'role'
);
PREPARE drop_user_role_statement FROM @drop_user_role;
EXECUTE drop_user_role_statement;
DEALLOCATE PREPARE drop_user_role_statement;
