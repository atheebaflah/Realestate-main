import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import SimpleSearchForm from "../components/SimpleSearchForm";

describe("SimpleSearchForm Component", () => {
  it("should render all search form fields", () => {
    render(<SimpleSearchForm onSearch={() => {}} onReset={() => {}} />);

    expect(screen.getByText("Search Properties")).toBeInTheDocument();
    expect(screen.getByLabelText(/Property Type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Min Price/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Max Price/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Min Bedrooms/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Max Bedrooms/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Added After/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Added Before/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Postcode Area/i)).toBeInTheDocument();
  });

  it("should render search and reset buttons", () => {
    render(<SimpleSearchForm onSearch={() => {}} onReset={() => {}} />);

    expect(screen.getByText(/Search Properties/i)).toBeInTheDocument();
    expect(screen.getByText(/Reset/i)).toBeInTheDocument();
  });

  it("should have correct property type options", () => {
    render(<SimpleSearchForm onSearch={() => {}} onReset={() => {}} />);

    const typeSelect = screen.getByLabelText(/Property Type/i);
    expect(typeSelect).toBeInTheDocument();

    const options = typeSelect.querySelectorAll("option");
    expect(options).toHaveLength(5); // Any, House, Flat, Apartment, Villa
  });
});
