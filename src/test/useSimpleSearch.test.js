import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useSimpleSearch } from "../hooks/useSimpleSearch";

// Mock property data for testing
const mockProperties = [
  {
    id: 1,
    type: "House",
    price: "RS.50,000,000",
    beds: 3,
    baths: 2,
    sqft: 2000,
    dateAdded: "2025-12-01",
    postcode: "CO3",
    title: "Test House",
    location: "Test Location",
  },
  {
    id: 2,
    type: "Flat",
    price: "RS.30,000,000",
    beds: 2,
    baths: 1,
    sqft: 1200,
    dateAdded: "2025-11-15",
    postcode: "GA8",
    title: "Test Flat",
    location: "Test Location 2",
  },
  {
    id: 3,
    type: "Villa",
    price: "RS.80,000,000",
    beds: 5,
    baths: 4,
    sqft: 3500,
    dateAdded: "2025-12-15",
    postcode: "EL9",
    title: "Test Villa",
    location: "Test Location 3",
  },
];

describe("useSimpleSearch Hook", () => {
  it("should return all properties initially", () => {
    const { result } = renderHook(() => useSimpleSearch(mockProperties));
    expect(result.current.results).toHaveLength(3);
    expect(result.current.results).toEqual(mockProperties);
  });

  it("should filter properties by type", () => {
    const { result } = renderHook(() => useSimpleSearch(mockProperties));

    act(() => {
      result.current.search({ type: "house" });
    });

    expect(result.current.results).toHaveLength(1);
    expect(result.current.results[0].type).toBe("House");
  });

  it("should filter properties by price range", () => {
    const { result } = renderHook(() => useSimpleSearch(mockProperties));

    act(() => {
      result.current.search({ minPrice: "40", maxPrice: "60" });
    });

    expect(result.current.results).toHaveLength(1);
    expect(result.current.results[0].id).toBe(1);
  });

  it("should filter properties by bedroom count", () => {
    const { result } = renderHook(() => useSimpleSearch(mockProperties));

    act(() => {
      result.current.search({ minBeds: "3", maxBeds: "4" });
    });

    expect(result.current.results).toHaveLength(1);
    expect(result.current.results[0].beds).toBe(3);
  });

  it("should filter properties by date range", () => {
    const { result } = renderHook(() => useSimpleSearch(mockProperties));

    act(() => {
      result.current.search({ dateAfter: "2025-12-01" });
    });

    expect(result.current.results).toHaveLength(2);
    expect(
      result.current.results.every(
        (p) => new Date(p.dateAdded) >= new Date("2025-12-01")
      )
    ).toBe(true);
  });

  it("should filter properties by postcode", () => {
    const { result } = renderHook(() => useSimpleSearch(mockProperties));

    act(() => {
      result.current.search({ postcode: "CO" });
    });

    expect(result.current.results).toHaveLength(1);
    expect(result.current.results[0].postcode).toBe("CO3");
  });

  it("should filter with multiple criteria simultaneously", () => {
    const { result } = renderHook(() => useSimpleSearch(mockProperties));

    act(() => {
      result.current.search({
        type: "villa",
        minBeds: "4",
        minPrice: "70",
      });
    });

    expect(result.current.results).toHaveLength(1);
    expect(result.current.results[0].type).toBe("Villa");
    expect(result.current.results[0].beds).toBeGreaterThanOrEqual(4);
  });

  it("should reset to show all properties", () => {
    const { result } = renderHook(() => useSimpleSearch(mockProperties));

    act(() => {
      result.current.search({ type: "house" });
    });

    expect(result.current.results).toHaveLength(1);

    act(() => {
      result.current.reset();
    });

    expect(result.current.results).toHaveLength(3);
  });

  it("should return empty array when no properties match", () => {
    const { result } = renderHook(() => useSimpleSearch(mockProperties));

    act(() => {
      result.current.search({ type: "apartment", minPrice: "200" });
    });

    expect(result.current.results).toHaveLength(0);
  });
});
