import React, { useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import ImageGallery from "react-image-gallery";
import { FaBath, FaBed, FaHeart, FaRuler, FaX } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa";

const PropertyPage = ({
  property,
  onClose,
  onFavouriteToggle,
  isFavourite,
}) => {
  if (!property) return null;

  // Prepare images for gallery
  const galleryImages = property.images.map((img) => ({
    original: img,
    thumbnail: img,
  }));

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

        {/* Image Gallery */}
        <div className="relative">
          <ImageGallery
            items={galleryImages}
            showPlayButton={false}
            showFullscreenButton={true}
            showNav={true}
            thumbnailPosition="bottom"
          />

          {/* Favourite Button */}
          <button
            onClick={() => onFavouriteToggle(property)}
            className={`absolute top-4 left-4 p-3 rounded-full transition-colors shadow-lg ${
              isFavourite
                ? "bg-red-500 text-white"
                : "bg-white/90 text-gray-600 hover:bg-white"
            }`}
          >
            <FaHeart size={24} />
          </button>

          {/* Property Type Badge */}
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

          {/* Tabs */}
          <Tabs>
            <TabList className="flex gap-4 border-b-2 border-gray-200 mb-6">
              <Tab
                className="px-6 py-3 font-semibold text-gray-600 cursor-pointer hover:text-blue-600 transition-colors outline-none"
                selectedClassName="text-blue-600 border-b-4 border-blue-600 -mb-0.5"
              >
                Description
              </Tab>
              <Tab
                className="px-6 py-3 font-semibold text-gray-600 cursor-pointer hover:text-blue-600 transition-colors outline-none"
                selectedClassName="text-blue-600 border-b-4 border-blue-600 -mb-0.5"
              >
                Floor Plan
              </Tab>
              <Tab
                className="px-6 py-3 font-semibold text-gray-600 cursor-pointer hover:text-blue-600 transition-colors outline-none"
                selectedClassName="text-blue-600 border-b-4 border-blue-600 -mb-0.5"
              >
                Location
              </Tab>
            </TabList>

            {/* Description Tab */}
            <TabPanel>
              <div className="prose max-w-none">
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
            </TabPanel>

            {/* Floor Plan Tab */}
            <TabPanel>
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
            </TabPanel>

            {/* Location Tab */}
            <TabPanel>
              <div>
                <h3 className="text-2xl font-bold mb-4">Location & Map</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Address</h4>
                    <p className="text-gray-700">{property.location}</p>
                    <p className="text-gray-600 text-sm mt-1">
                      Postcode Area: {property.postcode}
                    </p>
                  </div>

                  {/* Google Maps Embed */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="aspect-video w-full">
                      <iframe
                        title="Property Location"
                        width="100%"
                        height="100%"
                        style={{ border: 0, borderRadius: "0.5rem" }}
                        loading="lazy"
                        allowFullScreen
                        src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(
                          property.location
                        )}`}
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      Note: Replace YOUR_API_KEY with your Google Maps API key
                    </p>
                  </div>
                </div>
              </div>
            </TabPanel>
          </Tabs>

          {/* Contact Button */}
          <div className="mt-8 flex gap-4">
            <button className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors text-lg">
              Contact Agent
            </button>
            <button
              onClick={() => onFavouriteToggle(property)}
              className={`px-8 py-4 rounded-xl font-semibold transition-colors text-lg ${
                isFavourite
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyPage;
