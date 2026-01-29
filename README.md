# Dog Sitter - Community Web App

A Next.js application for connecting dog owners with dog sitters in their community, based on proximity.

## Features

- 🐕 Post dog sitting listings
- 📍 Location-based search using browser geolocation
- 📏 Distance filtering (0-50km range)
- 📱 Responsive design with Tailwind CSS
- 🗄️ Supabase database integration

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Language**: TypeScript

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to SQL Editor and run the schema from `supabase/schema.sql`
4. Get your project URL and anon key from Settings > API

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The `listings` table includes:
- `id` (UUID, primary key)
- `created_at` (timestamp)
- `owner_name` (text)
- `dog_name` (text)
- `dog_breed` (text)
- `description` (text)
- `phone_number` (text)
- `latitude` (double precision)
- `longitude` (double precision)
- `image_url` (text, optional)

## Features Overview

### Home Page
- Displays all listings in a grid
- Automatically requests user location
- Distance filter slider (0-50km)
- Shows distance from user for each listing

### Create Listing Page
- Form to post new listings
- Automatic location capture via browser geolocation
- All required fields validated
- Optional image URL field

### Distance Calculation
Uses the Haversine formula to calculate the distance between the user's location and each listing.

## Project Structure

```
├── app/
│   ├── create/
│   │   └── page.tsx          # Create listing form
│   ├── layout.tsx            # Root layout with Navbar
│   ├── page.tsx              # Home page with listings feed
│   └── globals.css           # Global styles
├── components/
│   ├── Navbar.tsx            # Navigation bar
│   └── ListingCard.tsx       # Individual listing card component
├── lib/
│   └── supabase.ts           # Supabase client and functions
├── types/
│   └── listing.ts            # TypeScript types
└── supabase/
    └── schema.sql            # Database schema
```

## Next Steps

- Add user authentication
- Add image upload functionality
- Implement real-time updates
- Add search and filter options
- Add user profiles
- Implement messaging between users


