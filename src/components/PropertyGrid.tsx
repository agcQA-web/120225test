import { useState } from "react";
import PropertyCard, { Property } from "./PropertyCard";

interface PropertyGridProps {
  properties?: Property[];
}

const defaultProperties: Property[] = [
  {
    id: "1",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    ],
    location: "Malibu, California",
    rating: 4.95,
    reviewCount: 127,
    pricePerNight: 450,
    availableDates: "Apr 15 - 20",
    title: "Beachfront Villa with Ocean Views",
  },
  {
    id: "2",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    location: "Aspen, Colorado",
    rating: 4.89,
    reviewCount: 203,
    pricePerNight: 680,
    availableDates: "May 1 - 6",
    title: "Luxury Mountain Chalet",
  },
  {
    id: "3",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    ],
    location: "Austin, Texas",
    rating: 4.92,
    reviewCount: 156,
    pricePerNight: 285,
    availableDates: "Apr 22 - 27",
    title: "Modern Downtown Loft",
  },
  {
    id: "4",
    images: [
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
    ],
    location: "Miami Beach, Florida",
    rating: 4.88,
    reviewCount: 94,
    pricePerNight: 395,
    availableDates: "Jun 10 - 15",
    title: "Art Deco Oceanfront Apartment",
  },
  {
    id: "5",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=800&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80",
    ],
    location: "Portland, Oregon",
    rating: 4.97,
    reviewCount: 178,
    pricePerNight: 320,
    availableDates: "May 8 - 13",
    title: "Cozy Craftsman Cottage",
  },
  {
    id: "6",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80",
    ],
    location: "Sedona, Arizona",
    rating: 4.93,
    reviewCount: 142,
    pricePerNight: 410,
    availableDates: "Apr 28 - May 3",
    title: "Desert Retreat with Red Rock Views",
  },
  {
    id: "7",
    images: [
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=800&q=80",
    ],
    location: "Charleston, South Carolina",
    rating: 4.91,
    reviewCount: 189,
    pricePerNight: 340,
    availableDates: "Jun 5 - 10",
    title: "Historic Southern Mansion",
  },
  {
    id: "8",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    location: "Lake Tahoe, Nevada",
    rating: 4.96,
    reviewCount: 211,
    pricePerNight: 525,
    availableDates: "Jul 1 - 6",
    title: "Lakeside Cabin with Private Dock",
  },
];

export default function PropertyGrid({
  properties = defaultProperties,
}: PropertyGridProps) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const handleFavoriteToggle = (id: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          isFavorited={favorites.has(property.id)}
          onFavoriteToggle={handleFavoriteToggle}
        />
      ))}
    </div>
  );
}
