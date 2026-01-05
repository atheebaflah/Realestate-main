import { useState } from "react";

// Simple search hook without external dependencies
export const useSimpleSearch = (properties) => {
  const [results, setResults] = useState(properties);

  const search = (criteria) => {
    let filtered = [...properties];

    // Property type
    if (criteria.type && criteria.type !== "any") {
      filtered = filtered.filter(
        (p) => p.type.toLowerCase() === criteria.type.toLowerCase()
      );
    }

    // Min price
    if (criteria.minPrice) {
      const min = parseFloat(criteria.minPrice) * 1000000;
      filtered = filtered.filter((p) => {
        const price = parseFloat(p.price.replace(/[^0-9.]/g, ""));
        return price >= min;
      });
    }

    // Max price
    if (criteria.maxPrice) {
      const max = parseFloat(criteria.maxPrice) * 1000000;
      filtered = filtered.filter((p) => {
        const price = parseFloat(p.price.replace(/[^0-9.]/g, ""));
        return price <= max;
      });
    }

    // Min bedrooms
    if (criteria.minBeds) {
      filtered = filtered.filter((p) => p.beds >= parseInt(criteria.minBeds));
    }

    // Max bedrooms
    if (criteria.maxBeds) {
      filtered = filtered.filter((p) => p.beds <= parseInt(criteria.maxBeds));
    }

    // Date after
    if (criteria.dateAfter) {
      filtered = filtered.filter(
        (p) => new Date(p.dateAdded) >= new Date(criteria.dateAfter)
      );
    }

    // Date before
    if (criteria.dateBefore) {
      filtered = filtered.filter(
        (p) => new Date(p.dateAdded) <= new Date(criteria.dateBefore)
      );
    }

    // Postcode
    if (criteria.postcode) {
      const search = criteria.postcode.toUpperCase().trim();
      filtered = filtered.filter((p) =>
        p.postcode.toUpperCase().includes(search)
      );
    }

    setResults(filtered);
    return filtered;
  };

  const reset = () => {
    setResults(properties);
  };

  return { results, search, reset };
};
