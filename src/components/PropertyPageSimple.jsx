import React, { useState } from "react";
import { FaBath, FaBed, FaRuler, FaX } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa";

const PropertyPageSimple = ({ property, onClose }) => {
  const [activeTab, setActiveTab] = useState("description");

  if (!property) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-3xl max-w-6xl w-full max-h-[95vh] overflow-y-auto shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-red-500 text-white p-3 rounded-full hover:bg-red-600 transition-colors shadow-lg"
        >
          <FaX size={20} />
        </button>

        {/* Main Image */}
        <div className="relative">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-96 object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full font-semibold shadow-lg">
            {property.type}
          </div>
        </div>

        {/* Property Details */}
        <div className="p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
              <FaLocationDot className="text-blue-600" />
              <span>{property.location}</span>
              <span className="ml-4 text-gray-400">
                Postcode: {property.postcode}
              </span>
            </div>

            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              {property.title}
            </h1>

            <div className="text-4xl font-bold text-blue-600 mb-4">
              {property.price}
            </div>

            {/* Property Stats */}
            <div className="flex gap-6 p-4 bg-blue-50 rounded-lg inline-flex">
              <div className="flex items-center gap-2">
                <FaBed className="text-blue-600" size={20} />
                <span className="font-semibold">{property.beds} Bedrooms</span>
              </div>

              <div className="flex items-center gap-2">
                <FaBath className="text-blue-600" size={20} />
                <span className="font-semibold">
                  {property.baths} Bathrooms
                </span>
              </div>

              <div className="flex items-center gap-2">
                <FaRuler className="text-blue-600" size={20} />
                <span className="font-semibold">{property.sqft} sqft</span>
              </div>
            </div>

            <div className="mt-3 text-sm text-gray-500">
              Listed:{" "}
              {new Date(property.dateAdded).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>

          {/* Simple Tabs */}
          <div className="mb-6">
            <div className="flex gap-4 border-b-2 border-gray-200">
              <button
                onClick={() => setActiveTab("description")}
                className={`px-6 py-3 font-semibold transition-colors ${
                  activeTab === "description"
                    ? "text-blue-600 border-b-4 border-blue-600 -mb-0.5"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab("floorplan")}
                className={`px-6 py-3 font-semibold transition-colors ${
                  activeTab === "floorplan"
                    ? "text-blue-600 border-b-4 border-blue-600 -mb-0.5"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Floor Plan
              </button>
              <button
                onClick={() => setActiveTab("images")}
                className={`px-6 py-3 font-semibold transition-colors ${
                  activeTab === "images"
                    ? "text-blue-600 border-b-4 border-blue-600 -mb-0.5"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Images
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="mb-8">
            {/* Description Tab */}
            {activeTab === "description" && (
              <div>
                <h3 className="text-2xl font-bold mb-4">
                  Property Description
                </h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {property.longDescription || property.description}
                </p>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold mb-2">Quick Summary</h4>
                  <p className="text-gray-600">{property.description}</p>
                </div>
              </div>
            )}

            {/* Floor Plan Tab */}
            {activeTab === "floorplan" && (
              <div>
                <h3 className="text-2xl font-bold mb-4">Floor Plan</h3>
                {property.floorPlan ? (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <img
                      src={property.floorPlan}
                      alt="Floor Plan"
                      className="w-full h-auto max-w-4xl mx-auto"
                    />
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <p className="text-gray-500">Floor plan not available</p>
                  </div>
                )}
              </div>
            )}

            {/* Images Tab */}
            {activeTab === "images" && (
              <div>
                <h3 className="text-2xl font-bold mb-4">Property Images</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.images && property.images.length > 0 ? (
                    property.images.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`Property ${index + 1}`}
                        className="w-full h-64 object-cover rounded-lg hover:scale-105 transition-transform cursor-pointer"
                      />
                    ))
                  ) : (
                    <p className="text-gray-500">
                      No additional images available
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Contact Button */}
          <div>
            <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors text-lg">
              Contact Agent
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyPageSimple;
