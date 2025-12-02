import { useState } from "react";
import {
  Home,
  Waves,
  Mountain,
  Palmtree,
  Castle,
  Tent,
  Ship,
  TreePine,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "beachfront", label: "Beachfront", icon: Waves },
  { id: "cabins", label: "Cabins", icon: Home },
  { id: "trending", label: "Trending", icon: Mountain },
  { id: "tropical", label: "Tropical", icon: Palmtree },
  { id: "castles", label: "Castles", icon: Castle },
  { id: "camping", label: "Camping", icon: Tent },
  { id: "boats", label: "Boats", icon: Ship },
  { id: "treehouses", label: "Treehouses", icon: TreePine },
];

export default function CategoryBar() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="border-b border-gray-200 bg-white sticky top-[73px] md:top-[89px] z-40">
      <div className="max-w-[2520px] mx-auto px-6 sm:px-10 lg:px-20">
        <div className="relative flex items-center gap-2 py-4">
          {/* Left Scroll Button */}
          <button className="hidden lg:flex absolute left-0 z-10 items-center justify-center w-8 h-8 bg-white border border-gray-300 rounded-full shadow-md hover:shadow-lg transition-shadow">
            <ChevronLeft className="w-4 h-4 text-gray-700" />
          </button>

          {/* Categories */}
          <div className="flex gap-8 overflow-x-auto scrollbar-hide lg:mx-10">
            {categories.map((category) => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() =>
                    setSelectedCategory(
                      isSelected ? null : category.id
                    )
                  }
                  className={cn(
                    "flex flex-col items-center gap-2 pb-3 border-b-2 transition-colors flex-shrink-0",
                    isSelected
                      ? "border-gray-900"
                      : "border-transparent hover:border-gray-300"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-6 h-6",
                      isSelected ? "text-gray-900" : "text-gray-500"
                    )}
                  />
                  <span
                    className={cn(
                      "text-xs font-medium whitespace-nowrap",
                      isSelected ? "text-gray-900" : "text-gray-500"
                    )}
                  >
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Scroll Button */}
          <button className="hidden lg:flex absolute right-0 z-10 items-center justify-center w-8 h-8 bg-white border border-gray-300 rounded-full shadow-md hover:shadow-lg transition-shadow">
            <ChevronRight className="w-4 h-4 text-gray-700" />
          </button>
        </div>
      </div>
    </div>
  );
}
