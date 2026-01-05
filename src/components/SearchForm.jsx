import React, { useState } from "react";
import Select from "react-select";
import DatePicker from "react-datepicker";
import Slider from "rc-slider";
import { FaSearch, FaRedo } from "react-icons/fa";

const { Range } = Slider;

const SearchForm = ({ onSearch, onReset }) => {
  const [searchCriteria, setSearchCriteria] = useState({
    type: null,
    priceRange: [0, 100000000],
    bedroomRange: [1, 10],
    dateAfter: null,
    dateBefore: null,
    postcode: "",
  });

  // Property type options
  const propertyTypes = [
    { value: "any", label: "Any Type" },
    { value: "house", label: "House" },
    { value: "flat", label: "Flat" },
    { value: "apartment", label: "Apartment" },
    { value: "villa", label: "Villa" },
  ];

  const handleTypeChange = (selectedOption) => {
    setSearchCriteria({ ...searchCriteria, type: selectedOption });
  };

  const handlePriceChange = (values) => {
    setSearchCriteria({ ...searchCriteria, priceRange: values });
  };

  const handleBedroomChange = (values) => {
    setSearchCriteria({ ...searchCriteria, bedroomRange: values });
  };

  const handleDateAfterChange = (date) => {
    setSearchCriteria({ ...searchCriteria, dateAfter: date });
  };

  const handleDateBeforeChange = (date) => {
    setSearchCriteria({ ...searchCriteria, dateBefore: date });
  };

  const handlePostcodeChange = (e) => {
    setSearchCriteria({ ...searchCriteria, postcode: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const criteria = {
      type: searchCriteria.type,
      minPrice: searchCriteria.priceRange[0],
      maxPrice: searchCriteria.priceRange[1],
      minBeds: searchCriteria.bedroomRange[0],
      maxBeds: searchCriteria.bedroomRange[1],
      dateAfter: searchCriteria.dateAfter,
      dateBefore: searchCriteria.dateBefore,
      postcode: searchCriteria.postcode,
    };
    onSearch(criteria);
  };

  const handleReset = () => {
    setSearchCriteria({
      type: null,
      priceRange: [0, 100000000],
      bedroomRange: [1, 10],
      dateAfter: null,
      dateBefore: null,
      postcode: "",
    });
    onReset();
  };

  const formatPrice = (value) => {
    return `RS.${(value / 1000000).toFixed(1)}M`;
  };

  return (
    <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl">
      <h3 className="text-xl font-bold mb-4 text-gray-800">
        Advanced Property Search
      </h3>

      <form onSubmit={handleSearch} className="space-y-6">
        {/* Property Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Property Type
          </label>
          <Select
            value={searchCriteria.type}
            onChange={handleTypeChange}
            options={propertyTypes}
            placeholder="Select property type..."
            isClearable
            className="text-gray-800"
            styles={{
              control: (base) => ({
                ...base,
                borderRadius: "0.5rem",
                borderColor: "#d1d5db",
                "&:hover": { borderColor: "#3b82f6" },
              }),
            }}
          />
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Price Range: {formatPrice(searchCriteria.priceRange[0])} -{" "}
            {formatPrice(searchCriteria.priceRange[1])}
          </label>
          <div className="px-2 py-4">
            <Range
              min={0}
              max={100000000}
              step={1000000}
              value={searchCriteria.priceRange}
              onChange={handlePriceChange}
              trackStyle={[{ backgroundColor: "#3b82f6" }]}
              handleStyle={[
                { borderColor: "#3b82f6", backgroundColor: "#fff" },
                { borderColor: "#3b82f6", backgroundColor: "#fff" },
              ]}
              railStyle={{ backgroundColor: "#e5e7eb" }}
            />
          </div>
        </div>

        {/* Bedroom Range */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Bedrooms: {searchCriteria.bedroomRange[0]} -{" "}
            {searchCriteria.bedroomRange[1]}
          </label>
          <div className="px-2 py-4">
            <Range
              min={1}
              max={10}
              step={1}
              value={searchCriteria.bedroomRange}
              onChange={handleBedroomChange}
              trackStyle={[{ backgroundColor: "#3b82f6" }]}
              handleStyle={[
                { borderColor: "#3b82f6", backgroundColor: "#fff" },
                { borderColor: "#3b82f6", backgroundColor: "#fff" },
              ]}
              railStyle={{ backgroundColor: "#e5e7eb" }}
            />
          </div>
        </div>

        {/* Date Range */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Added After
            </label>
            <DatePicker
              selected={searchCriteria.dateAfter}
              onChange={handleDateAfterChange}
              dateFormat="yyyy-MM-dd"
              placeholderText="Select start date"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              isClearable
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Added Before
            </label>
            <DatePicker
              selected={searchCriteria.dateBefore}
              onChange={handleDateBeforeChange}
              dateFormat="yyyy-MM-dd"
              placeholderText="Select end date"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              isClearable
            />
          </div>
        </div>

        {/* Postcode */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Postcode Area (e.g., CO3, GA8, EL9)
          </label>
          <input
            type="text"
            value={searchCriteria.postcode}
            onChange={handlePostcodeChange}
            placeholder="Enter postcode area..."
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <FaSearch />
            Search Properties
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors flex items-center justify-center gap-2"
          >
            <FaRedo />
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
