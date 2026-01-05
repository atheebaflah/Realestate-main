import Home from "./components/Home.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import SimpleSearchForm from "./components/SimpleSearchForm.jsx";
import { useState } from "react";
import { useSimpleSearch } from "./hooks/useSimpleSearch.js";
import { useSimpleFavourites } from "./hooks/useSimpleFavourites.js";
import properties from "./properties";

function App() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [activeTab, setActiveTab] = useState("description");

  const { results, search, reset } = useSimpleSearch(properties);
  const { favourites, addFavourite, removeFavourite, clearAll, isFavourite } =
    useSimpleFavourites();

  return (
    <div className="min-h-screen w-full bg-gray-50">
      <Home />

      {/* Search Form */}
      <section className="max-w-7xl mx-auto py-8 px-4">
        <SimpleSearchForm onSearch={search} onReset={reset} />
      </section>

      {/* Main Content: Properties + Favourites Sidebar */}
      <section className="max-w-7xl mx-auto py-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Properties Display - 3 columns */}
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              Properties ({results.length} found)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {results.map((property) => (
                <div
                  key={property.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 transition-all"
                >
                  <div className="relative">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-64 object-cover cursor-pointer"
                      onClick={() => setSelectedProperty(property)}
                    />
                    <button
                      onClick={() =>
                        isFavourite(property.id)
                          ? removeFavourite(property.id)
                          : addFavourite(property)
                      }
                      className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
                        isFavourite(property.id)
                          ? "bg-red-500 text-white"
                          : "bg-white text-gray-600 hover:bg-red-50"
                      }`}
                    >
                      ❤️
                    </button>
                    <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {property.type}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3
                      className="text-xl font-bold mb-2 text-gray-800 cursor-pointer hover:text-blue-600"
                      onClick={() => setSelectedProperty(property)}
                    >
                      {property.title}
                    </h3>
                    <p className="text-blue-600 font-bold text-2xl mb-2">
                      {property.price}
                    </p>
                    <p className="text-gray-600 mb-3">📍 {property.location}</p>
                    <div className="flex gap-3 text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                      <span>🛏️ {property.beds}</span>
                      <span>🛁 {property.baths}</span>
                      <span>📐 {property.sqft} sqft</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Favourites Sidebar - 1 column */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">
                  ❤️ Favourites ({favourites.length})
                </h3>
                {favourites.length > 0 && (
                  <button
                    onClick={clearAll}
                    className="text-red-500 text-sm font-semibold hover:text-red-700"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {favourites.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  No favourites yet. Click ❤️ to add properties.
                </p>
              ) : (
                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                  {favourites.map((property) => (
                    <div
                      key={property.id}
                      className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex gap-3">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-20 h-20 object-cover rounded cursor-pointer"
                          onClick={() => setSelectedProperty(property)}
                        />
                        <div className="flex-1 min-w-0">
                          <h4
                            className="font-semibold text-sm text-gray-800 truncate cursor-pointer hover:text-blue-600"
                            onClick={() => setSelectedProperty(property)}
                          >
                            {property.title}
                          </h4>
                          <p className="text-blue-600 font-bold text-sm">
                            {property.price}
                          </p>
                          <button
                            onClick={() => removeFavourite(property.id)}
                            className="text-red-500 text-xs hover:text-red-700 mt-1"
                          >
                            🗑️ Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />

      {/* Property Details Modal with Tabs */}
      {selectedProperty && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto"
          onClick={() => setSelectedProperty(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                className="w-full h-96 object-cover"
              />
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-semibold"
              >
                ✕ Close
              </button>
              <button
                onClick={() =>
                  isFavourite(selectedProperty.id)
                    ? removeFavourite(selectedProperty.id)
                    : addFavourite(selectedProperty)
                }
                className={`absolute top-4 left-4 px-4 py-2 rounded-lg font-semibold ${
                  isFavourite(selectedProperty.id)
                    ? "bg-red-500 text-white"
                    : "bg-white text-gray-700 hover:bg-red-50"
                }`}
              >
                {isFavourite(selectedProperty.id)
                  ? "❤️ Favourited"
                  : "🤍 Add to Favourites"}
              </button>
              <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full font-semibold">
                {selectedProperty.type}
              </div>
            </div>

            <div className="p-8">
              <p className="text-gray-600 mb-2">
                📍 {selectedProperty.location} • Postcode:{" "}
                {selectedProperty.postcode}
              </p>
              <h1 className="text-4xl font-bold mb-2 text-gray-800">
                {selectedProperty.title}
              </h1>
              <p className="text-4xl font-bold text-blue-600 mb-4">
                {selectedProperty.price}
              </p>

              <div className="flex gap-6 mb-6 bg-blue-50 p-4 rounded-lg">
                <div>
                  🛏️ <strong>{selectedProperty.beds}</strong> Bedrooms
                </div>
                <div>
                  🛁 <strong>{selectedProperty.baths}</strong> Bathrooms
                </div>
                <div>
                  📐 <strong>{selectedProperty.sqft}</strong> sqft
                </div>
              </div>

              <p className="text-sm text-gray-500 mb-6">
                Listed:{" "}
                {new Date(selectedProperty.dateAdded).toLocaleDateString()}
              </p>

              {/* Custom Tabs */}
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
                    📝 Description
                  </button>
                  <button
                    onClick={() => setActiveTab("floorplan")}
                    className={`px-6 py-3 font-semibold transition-colors ${
                      activeTab === "floorplan"
                        ? "text-blue-600 border-b-4 border-blue-600 -mb-0.5"
                        : "text-gray-600 hover:text-blue-600"
                    }`}
                  >
                    📐 Floor Plan
                  </button>
                  <button
                    onClick={() => setActiveTab("images")}
                    className={`px-6 py-3 font-semibold transition-colors ${
                      activeTab === "images"
                        ? "text-blue-600 border-b-4 border-blue-600 -mb-0.5"
                        : "text-gray-600 hover:text-blue-600"
                    }`}
                  >
                    🖼️ Images ({selectedProperty.images?.length || 0})
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="mb-8">
                {activeTab === "description" && (
                  <div>
                    <h3 className="text-2xl font-bold mb-4">
                      Property Description
                    </h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {selectedProperty.longDescription ||
                        selectedProperty.description}
                    </p>
                  </div>
                )}

                {activeTab === "floorplan" && (
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Floor Plan</h3>
                    {selectedProperty.floorPlan ? (
                      <img
                        src={selectedProperty.floorPlan}
                        alt="Floor Plan"
                        className="w-full rounded-lg"
                      />
                    ) : (
                      <p className="text-gray-500 text-center py-12 bg-gray-50 rounded-lg">
                        Floor plan not available
                      </p>
                    )}
                  </div>
                )}

                {activeTab === "images" && (
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Property Images</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {selectedProperty.images &&
                      selectedProperty.images.length > 0 ? (
                        selectedProperty.images.map((img, index) => (
                          <img
                            key={index}
                            src={img}
                            alt={`Property ${index + 1}`}
                            className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform"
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

              <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 text-lg">
                📞 Contact Agent
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
