import React from "react";
import { useDrag, useDrop } from "react-dnd";
import { FaBath, FaBed, FaRuler, FaTrash } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const ItemTypes = {
  PROPERTY: "property",
};

// Draggable Property Card
export const DraggablePropertyCard = ({
  property,
  onPropertyClick,
  onFavouriteToggle,
  isFavourite,
}) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.PROPERTY,
    item: { property },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`bg-white rounded-2xl drop-shadow-lg overflow-hidden hover:drop-shadow-xl hover:scale-105 transition-all duration-300 relative group cursor-move ${
        isDragging ? "opacity-50" : "opacity-100"
      }`}
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
    >
      <div className="relative">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
          onClick={() => onPropertyClick(property)}
        />
        <button
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors duration-200 ${
            isFavourite
              ? "bg-red-500 text-white"
              : "bg-white/70 hover:bg-white text-gray-600"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onFavouriteToggle(property);
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {property.type}
        </div>
      </div>

      <div className="p-6" onClick={() => onPropertyClick(property)}>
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
      </div>

      {/* Drag Indicator */}
      <div className="absolute bottom-2 right-2 text-gray-400 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
        Drag to favourites
      </div>
    </div>
  );
};

// Favourites List Component
const FavouritesList = ({ favourites, onRemove, onClear, onPropertyClick }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.PROPERTY,
    drop: (item) => {
      // This will be handled by the parent component
      return { dropped: true };
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  if (favourites.length === 0) {
    return (
      <div
        ref={drop}
        className={`bg-white rounded-2xl p-6 shadow-lg sticky top-4 transition-colors ${
          isOver ? "bg-blue-50 border-2 border-blue-500 border-dashed" : ""
        }`}
      >
        <h3 className="text-xl font-bold mb-4 text-gray-800">
          My Favourites ({favourites.length})
        </h3>
        <div className="text-center py-8">
          <div className="text-4xl mb-2">❤️</div>
          <p className="text-gray-500">No favourites yet</p>
          <p className="text-sm text-gray-400 mt-2">
            Click the heart icon or drag properties here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={drop}
      className={`bg-white rounded-2xl p-6 shadow-lg sticky top-4 transition-colors ${
        isOver ? "bg-blue-50 border-2 border-blue-500 border-dashed" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800">
          My Favourites ({favourites.length})
        </h3>
        <button
          onClick={onClear}
          className="text-red-500 hover:text-red-700 text-sm font-semibold"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {favourites.map((property) => (
          <FavouritePropertyCard
            key={property.id}
            property={property}
            onRemove={onRemove}
            onClick={onPropertyClick}
          />
        ))}
      </div>
    </div>
  );
};

// Individual Favourite Property Card
const FavouritePropertyCard = ({ property, onRemove, onClick }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.PROPERTY,
    item: { property, fromFavourites: true },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors cursor-move ${
        isDragging ? "opacity-50" : "opacity-100"
      }`}
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
    >
      <div className="flex gap-3">
        <img
          src={property.image}
          alt={property.title}
          className="w-20 h-20 object-cover rounded-lg cursor-pointer"
          onClick={() => onClick(property)}
        />
        <div className="flex-1 min-w-0">
          <h4
            className="font-semibold text-gray-800 truncate cursor-pointer hover:text-blue-600"
            onClick={() => onClick(property)}
          >
            {property.title}
          </h4>
          <p className="text-sm text-blue-600 font-bold">{property.price}</p>
          <p className="text-xs text-gray-500 truncate">{property.location}</p>
        </div>
        <button
          onClick={() => onRemove(property.id)}
          className="text-red-500 hover:text-red-700 p-2"
          title="Remove from favourites"
        >
          <FaTrash size={14} />
        </button>
      </div>
      <div className="text-xs text-gray-400 mt-1">Drag out to remove</div>
    </div>
  );
};

// Drop Zone for removing favourites
export const RemoveDropZone = ({ onDrop }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.PROPERTY,
    drop: (item) => {
      if (item.fromFavourites) {
        onDrop(item.property.id);
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={`fixed bottom-8 right-8 p-4 rounded-full shadow-lg transition-all ${
        isOver
          ? "bg-red-500 text-white scale-110"
          : "bg-gray-800 text-white opacity-50 hover:opacity-100"
      }`}
    >
      <FaTrash size={24} />
      <div className="text-xs mt-1">Drop to remove</div>
    </div>
  );
};

export default FavouritesList;
