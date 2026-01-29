'use client'

import type { Listing } from '@/types/listing'

interface ListingCardProps {
  listing: Listing
  userLocation: { lat: number; lng: number } | null
}

export default function ListingCard({ listing, userLocation }: ListingCardProps) {
  const distance = userLocation
    ? calculateDistance(
        userLocation.lat,
        userLocation.lng,
        listing.latitude,
        listing.longitude
      )
    : null

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {listing.image_url && (
        <img
          src={listing.image_url}
          alt={listing.dog_name}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-gray-900">{listing.dog_name}</h3>
          {distance !== null && (
            <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
              {distance.toFixed(1)} km away
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600 mb-2">
          <span className="font-medium">Breed:</span> {listing.dog_breed}
        </p>
        <p className="text-sm text-gray-600 mb-2">
          <span className="font-medium">Owner:</span> {listing.owner_name}
        </p>
        <p className="text-gray-700 mb-4 line-clamp-3">{listing.description}</p>
        <div className="flex items-center justify-between">
          <a
            href={`tel:${listing.phone_number}`}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm"
          >
            📞 {listing.phone_number}
          </a>
          <span className="text-xs text-gray-500">
            {new Date(listing.created_at).toLocaleDateString()}
          </span>
        </div>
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


