-- Replaces the "Giấy dó" (antique-paper) reading background with Vietnamese folk
-- paintings (tranh dân gian). Existing profiles that still reference the retired
-- 'antique-paper' id are migrated to the new default 'dong-ho-painting' so their
-- saved background resolves to a real image instead of falling back.
UPDATE user_profiles
SET background_id = 'dong-ho-painting'
WHERE background_id = 'antique-paper';
