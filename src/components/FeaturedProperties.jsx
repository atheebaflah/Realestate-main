import React from "react";
import { DraggablePropertyCard } from "./FavouritesList";

const FeaturedProperties = ({
  setSelectedProperty,
  onFavouriteToggle,
  isFavourite,
}) => {
  return (
    <section className="max-w-7xl mx-auto py-16 px-4">
      <h2 className="text-3xl font-bold mb-8">Featured Properties</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Properties will be passed from parent */}
      </div>
    </section>
  );
};

export default FeaturedProperties;
