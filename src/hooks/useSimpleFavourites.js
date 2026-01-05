import { useState, useEffect } from "react";

// Simple favourites hook with localStorage
export const useSimpleFavourites = () => {
  const [favourites, setFavourites] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("favourites");
    if (saved) {
      setFavourites(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const addFavourite = (property) => {
    // Check for duplicates
    if (favourites.some((fav) => fav.id === property.id)) {
      alert("This property is already in your favourites!");
      return false;
    }
    setFavourites([...favourites, property]);
    return true;
  };

  const removeFavourite = (propertyId) => {
    setFavourites(favourites.filter((fav) => fav.id !== propertyId));
  };

  const clearAll = () => {
    if (window.confirm("Clear all favourites?")) {
      setFavourites([]);
    }
  };

  const isFavourite = (propertyId) => {
    return favourites.some((fav) => fav.id === propertyId);
  };

  return {
    favourites,
    addFavourite,
    removeFavourite,
    clearAll,
    isFavourite,
  };
};
