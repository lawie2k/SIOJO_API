-- Add is_deleted column for soft delete
-- Run this once in your MySQL database (e.g. mysql -u root -p school_db < add_soft_delete.sql)

ALTER TABLE students ADD COLUMN is_deleted TINYINT(1) DEFAULT 0;
