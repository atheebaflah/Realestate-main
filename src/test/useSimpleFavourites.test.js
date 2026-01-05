import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useSimpleFavourites } from "../hooks/useSimpleFavourites";

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    },
    removeItem: (key) => {
      delete store[key];
    },
  };
})();

global.localStorage = localStorageMock;
global.alert = vi.fn();
global.confirm = vi.fn(() => true);

const mockProperty1 = {
  id: 1,
  title: "Test Property 1",
  price: "RS.50,000,000",
  location: "Test Location",
};

const mockProperty2 = {
  id: 2,
  title: "Test Property 2",
  price: "RS.30,000,000",
  location: "Test Location 2",
};

describe("useSimpleFavourites Hook", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("should start with empty favourites", () => {
    const { result } = renderHook(() => useSimpleFavourites());
    expect(result.current.favourites).toHaveLength(0);
  });

  it("should add a property to favourites", () => {
    const { result } = renderHook(() => useSimpleFavourites());

    act(() => {
      const added = result.current.addFavourite(mockProperty1);
      expect(added).toBe(true);
    });

    expect(result.current.favourites).toHaveLength(1);
    expect(result.current.favourites[0]).toEqual(mockProperty1);
  });

  it("should prevent duplicate favourites", () => {
    const { result } = renderHook(() => useSimpleFavourites());

    act(() => {
      result.current.addFavourite(mockProperty1);
    });

    act(() => {
      const added = result.current.addFavourite(mockProperty1);
      expect(added).toBe(false);
    });

    expect(result.current.favourites).toHaveLength(1);
    expect(global.alert).toHaveBeenCalledWith(
      "This property is already in your favourites!"
    );
  });

  it("should add multiple different properties", () => {
    const { result } = renderHook(() => useSimpleFavourites());

    act(() => {
      result.current.addFavourite(mockProperty1);
      result.current.addFavourite(mockProperty2);
    });

    expect(result.current.favourites).toHaveLength(2);
  });

  it("should remove a property from favourites", () => {
    const { result } = renderHook(() => useSimpleFavourites());

    act(() => {
      result.current.addFavourite(mockProperty1);
      result.current.addFavourite(mockProperty2);
    });

    expect(result.current.favourites).toHaveLength(2);

    act(() => {
      result.current.removeFavourite(1);
    });

    expect(result.current.favourites).toHaveLength(1);
    expect(result.current.favourites[0].id).toBe(2);
  });

  it("should clear all favourites", () => {
    const { result } = renderHook(() => useSimpleFavourites());

    act(() => {
      result.current.addFavourite(mockProperty1);
      result.current.addFavourite(mockProperty2);
    });

    expect(result.current.favourites).toHaveLength(2);

    act(() => {
      result.current.clearAll();
    });

    expect(result.current.favourites).toHaveLength(0);
    expect(global.confirm).toHaveBeenCalledWith("Clear all favourites?");
  });

  it("should check if property is favourite", () => {
    const { result } = renderHook(() => useSimpleFavourites());

    act(() => {
      result.current.addFavourite(mockProperty1);
    });

    expect(result.current.isFavourite(1)).toBe(true);
    expect(result.current.isFavourite(2)).toBe(false);
  });

  it("should persist favourites in localStorage", () => {
    const { result } = renderHook(() => useSimpleFavourites());

    act(() => {
      result.current.addFavourite(mockProperty1);
    });

    const stored = localStorage.getItem("favourites");
    expect(stored).toBeTruthy();
    const parsed = JSON.parse(stored);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].id).toBe(1);
  });

  it("should load favourites from localStorage on mount", () => {
    localStorage.setItem(
      "favourites",
      JSON.stringify([mockProperty1, mockProperty2])
    );

    const { result } = renderHook(() => useSimpleFavourites());

    expect(result.current.favourites).toHaveLength(2);
    expect(result.current.favourites[0].id).toBe(1);
    expect(result.current.favourites[1].id).toBe(2);
  });
});
