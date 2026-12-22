-- each booking keeps the price it was made at, so later price edits never change history
ALTER TABLE bookings ADD COLUMN price INTEGER NOT NULL DEFAULT 0 CHECK (price >= 0);
UPDATE bookings b SET price = c.price_per_hour FROM courts c WHERE c.id = b.court_id;
