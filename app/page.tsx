'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import ListingCard from '@/components/ListingCard'
import { getListings } from '@/lib/supabase'
import type { Listing } from '@/types/listing'

export default function Home() {
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [maxDistance, setMaxDistance] = useState(50)
  const [locationError, setLocationError] = useState<string | null>(null)

  useEffect(() => {
    // Get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          setLocationError('Unable to get your location. Please enable location services.')
          console.error('Geolocation error:', error)
        }
      )
    } else {
      setLocationError('Geolocation is not supported by your browser.')
    }

    // Fetch listings
    fetchListings()
  }, [])

  const fetchListings = async () => {
    try {
      const data = await getListings()
      setListings(data || [])
    } catch (error) {
      console.error('Error fetching listings:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Find Dog Care Near You
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Connect with dog owners and sitters in your community
        </p>
        <Link
          href="/create"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors shadow-lg"
        >
          Post a Listing
        </Link>
      </div>

      {/* Location Status */}
      {locationError && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="text-yellow-800">{locationError}</p>
        </div>
      )}

      {/* Distance Filter */}
      {userLocation && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Maximum Distance: {maxDistance} km
          </label>
          <input
            type="range"
            min="0"
            max="50"
            value={maxDistance}
            onChange={(e) => setMaxDistance(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0 km</span>
            <span>50 km</span>
          </div>
        </div>
      )}

      {/* Listings Feed */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Available Listings</h2>
        
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading listings...</p>
          </div>
        ) : listings.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-600 mb-4">No listings found.</p>
            <Link
              href="/create"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Be the first to post one!
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings
              .filter((listing) => {
                if (!userLocation) return true
                const distance = calculateDistance(
                  userLocation.lat,
                  userLocation.lng,
                  listing.latitude,
                  listing.longitude
                )
                return distance <= maxDistance
              })
              .map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  userLocation={userLocation}
                />
              ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Haversine formula to calculate distance between two coordinates
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180)
}


