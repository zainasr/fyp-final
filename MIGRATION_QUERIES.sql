-- ============================================
-- Multi-Theme System Migration Queries
-- Run these queries in MySQL Workbench
-- ============================================

-- Step 1: Add theme_version column to stores table
ALTER TABLE stores
ADD COLUMN theme_version INT DEFAULT 1 AFTER description,
ADD INDEX idx_theme_version (theme_version);

-- Step 2: Add theme_version column to store_themes table
ALTER TABLE store_themes
ADD COLUMN theme_version INT DEFAULT 1 AFTER store_id,
ADD INDEX idx_theme_version (theme_version);

-- Step 3: Update existing stores to have theme_version = 1 (if any exist)
UPDATE stores SET theme_version = 1 WHERE theme_version IS NULL;

-- Step 4: Update existing store_themes to have theme_version = 1 (if any exist)
UPDATE store_themes SET theme_version = 1 WHERE theme_version IS NULL;

-- ============================================
-- Verification Queries (Optional)
-- ============================================

-- Check if theme_version was added to stores table
DESCRIBE stores;

-- Check if theme_version was added to store_themes table
DESCRIBE store_themes;

-- View all stores with their theme versions
SELECT id, store_name, display_name, theme_version, created_at 
FROM stores 
ORDER BY created_at DESC;

-- View all store themes with their versions
SELECT st.id, st.store_id, s.store_name, st.theme_version, st.created_at
FROM store_themes st
JOIN stores s ON st.store_id = s.id
ORDER BY st.created_at DESC;

