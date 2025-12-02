import { useState } from "react";
import { Heart, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Property {
  id: string;
  images: string[];
  location: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  availableDates: string;
  title: string;
}

interface PropertyCardProps {
  property: Property;
  onFavoriteToggle?: (id: string) => void;
  isFavorited?: boolean;
}

export default function PropertyCard({
  property = {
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
  onFavoriteToggle,
  isFavorited = false,
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [localFavorited, setLocalFavorited] = useState(isFavorited);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleDotClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex(index);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLocalFavorited(!localFavorited);
    onFavoriteToggle?.(property.id);
  };

  return (
    <div
      className={cn(
        "group cursor-pointer transition-transform duration-300 ease-out",
        isHovered && "scale-[1.02]"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Carousel */}
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-gray-100">
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover"
        />

        {/* Heart Icon */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2 rounded-full hover:scale-110 transition-transform z-10"
          aria-label={localFavorited ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={cn(
              "w-6 h-6 stroke-2 transition-colors",
              localFavorited
                ? "fill-red-500 stroke-red-500"
                : "fill-black/30 stroke-white"
            )}
          />
        </button>

        {/* Navigation Arrows */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className={cn(
                "absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 hover:bg-white shadow-md transition-opacity",
                isHovered ? "opacity-100" : "opacity-0"
              )}
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4 text-gray-800" />
            </button>
            <button
              onClick={handleNextImage}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 hover:bg-white shadow-md transition-opacity",
                isHovered ? "opacity-100" : "opacity-0"
              )}
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4 text-gray-800" />
            </button>
          </>
        )}

        {/* Dot Navigation */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => handleDotClick(e, index)}
                className={cn(
                  "w-1.5 h-1.5 rounded-full transition-all",
                  index === currentImageIndex
                    ? "bg-white w-2 h-2"
                    : "bg-white/60 hover:bg-white/80"
                )}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="space-y-1">
        {/* Location and Rating */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 truncate flex-1">
            {property.location}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-3.5 h-3.5 fill-black stroke-black" />
            <span className="text-sm font-medium text-gray-900">
              {property.rating.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Title */}
        <p className="text-gray-600 text-sm truncate">{property.title}</p>

        {/* Available Dates */}
        <p className="text-gray-600 text-sm">{property.availableDates}</p>

        {/* Price */}
        <div className="pt-1">
          <span className="font-semibold text-gray-900">
            ${property.pricePerNight}
          </span>
          <span className="text-gray-600 text-sm"> night</span>
        </div>
      </div>
    </div>
  );
}
