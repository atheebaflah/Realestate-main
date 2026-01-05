import React from "react";
import { FaBath, FaBed, FaHeart, FaRuler } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const SearchResults = ({ properties, onPropertyClick, resultCount }) => {
  if (properties.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🏠</div>
        <h3 className="text-2xl font-bold text-gray-700 mb-2">
          No Properties Found
        </h3>
        <p className="text-gray-500">
          Try adjusting your search criteria to find more properties
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-800">
          Search Results
          <span className="text-blue-600 ml-2">({resultCount} properties)</span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded-2xl drop-shadow-lg overflow-hidden hover:drop-shadow-xl hover:scale-105 transition-all duration-300 relative group cursor-pointer"
            onClick={() => onPropertyClick(property)}
          >
            <div className="relative">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <button
                className="absolute top-4 right-4 p-2 rounded-full bg-white/70 hover:bg-white transition-colors duration-200"
                onClick={(e) => {
                  e.stopPropagation();
                  // Favourite functionality will be added in Phase 4
                }}
              >
                <FaHeart className="text-gray-600 hover:text-red-500 transition-colors duration-200" />
              </button>

              {/* Property Type Badge */}
              <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {property.type}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                <FaLocationDot className="text-blue-600" />
                <span>{property.location}</span>
              </div>

              <div className="text-2xl font-bold text-blue-600 mb-2">
                {property.price}
              </div>

              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                {property.title}
              </h3>

              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <FaBed className="text-blue-600" />
                  <span className="text-gray-600">{property.beds} Beds</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaBath className="text-blue-600" />
                  <span className="text-gray-600">{property.baths} Baths</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaRuler className="text-blue-600" />
                  <span className="text-gray-600">{property.sqft} sqft</span>
                </div>
              </div>

              {/* Date Added */}
              <div className="mt-3 text-sm text-gray-500">
                Added: {new Date(property.dateAdded).toLocaleDateString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
