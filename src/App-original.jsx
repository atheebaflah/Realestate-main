import PropertyPage from "./components/PropertyPage";
import SearchForm from "./components/SearchForm";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import FavouritesList, {
  DraggablePropertyCard,
  RemoveDropZone,
} from "./components/FavouritesList";
import { useState } from "react";
import { DndProvider, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { usePropertySearch } from "./hooks/usePropertySearch";
import { useFavourites } from "./hooks/useFavourites";
import properties from "./properties";

function AppContent() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showSearch, setShowSearch] = useState(false);

  const { filteredProperties, updateCriteria, resetSearch } =
    usePropertySearch(properties);

  const {
    favourites,
    addFavourite,
    removeFavourite,
    clearFavourites,
    isFavourite,
    toggleFavourite,
  } = useFavourites();

  const handleSearch = (criteria) => {
    updateCriteria(criteria);
    setShowSearch(true);
  };

  const handleReset = () => {
    resetSearch();
    setShowSearch(false);
  };

  const handleFavouriteToggle = (property) => {
    const added = toggleFavourite(property);
    if (!added && isFavourite(property.id)) {
      console.log("Removed from favourites");
    } else if (added) {
      console.log("Added to favourites");
    } else {
      alert("This property is already in your favourites!");
    }
  };

  // Drop zone for adding to favourites
  const [{ isOver }, drop] = useDrop(() => ({
    accept: "property",
    drop: (item) => {
      if (!item.fromFavourites) {
        const added = addFavourite(item.property);
        if (!added) {
          alert("This property is already in your favourites!");
        }
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  const displayProperties = showSearch ? filteredProperties : properties;

  return (
    <div className="min-h-screen w-full bg-gray-50">
      <Home onShowSearch={() => setShowSearch(true)} />

      {/* Search Section */}
      <section id="search-section" className="max-w-7xl mx-auto py-16 px-4">
        <SearchForm onSearch={handleSearch} onReset={handleReset} />
      </section>

      {/* Results or Featured Properties with Favourites Sidebar */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content - Properties */}
          <div className="lg:col-span-3">
            {showSearch && (
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-800">
                  Search Results
                  <span className="text-blue-600 ml-2">
                    ({displayProperties.length} properties)
                  </span>
                </h3>
              </div>
            )}

            {displayProperties.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🏠</div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No Properties Found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your search criteria to find more properties
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {displayProperties.map((property) => (
                  <DraggablePropertyCard
                    key={property.id}
                    property={property}
                    onPropertyClick={setSelectedProperty}
                    onFavouriteToggle={handleFavouriteToggle}
                    isFavourite={isFavourite(property.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar - Favourites */}
          <div className="lg:col-span-1" ref={drop}>
            <FavouritesList
              favourites={favourites}
              onRemove={removeFavourite}
              onClear={clearFavourites}
              onPropertyClick={setSelectedProperty}
            />
          </div>
        </div>
      </section>

      <Contact />
      <Footer />

      {/* Remove Drop Zone */}
      <RemoveDropZone onDrop={removeFavourite} />

      {selectedProperty && (
        <PropertyPage
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onFavouriteToggle={handleFavouriteToggle}
          isFavourite={isFavourite(selectedProperty.id)}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <AppContent />
    </DndProvider>
  );
}

export default App;
