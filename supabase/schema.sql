-- Create the listings table
CREATE TABLE IF NOT EXISTS listings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  owner_name TEXT NOT NULL,
  dog_name TEXT NOT NULL,
  dog_breed TEXT NOT NULL,
  description TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  image_url TEXT
);

-- Create indexes on latitude and longitude for faster distance queries
CREATE INDEX IF NOT EXISTS listings_lat_idx ON listings (latitude);
CREATE INDEX IF NOT EXISTS listings_lng_idx ON listings (longitude);

-- Optional: Enable PostGIS extension for advanced geospatial queries
-- Uncomment the following lines if you want to use PostGIS functions:
-- CREATE EXTENSION IF NOT EXISTS postgis;
-- CREATE INDEX IF NOT EXISTS listings_location_gist_idx ON listings USING GIST (
--   ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)
-- );

-- Add a comment to the table
COMMENT ON TABLE listings IS 'Dog sitting listings with location data';

