import { useState } from "react";

const SimpleSearchForm = ({ onSearch, onReset }) => {
  const [criteria, setCriteria] = useState({
    type: "any",
    minPrice: "",
    maxPrice: "",
    minBeds: "",
    maxBeds: "",
    dateAfter: "",
    dateBefore: "",
    postcode: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(criteria);
  };

  const handleReset = () => {
    setCriteria({
      type: "any",
      minPrice: "",
      maxPrice: "",
      minBeds: "",
      maxBeds: "",
      dateAfter: "",
      dateBefore: "",
      postcode: "",
    });
    onReset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-lg"
    >
      <h3 className="text-2xl font-bold mb-6 text-gray-800">
        Search Properties
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Property Type */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Property Type
          </label>
          <select
            value={criteria.type}
            onChange={(e) => setCriteria({ ...criteria, type: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="any">Any Type</option>
            <option value="house">House</option>
            <option value="flat">Flat</option>
            <option value="apartment">Apartment</option>
            <option value="villa">Villa</option>
          </select>
        </div>

        {/* Min Price */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Min Price (Million RS)
          </label>
          <input
            type="number"
            value={criteria.minPrice}
            onChange={(e) =>
              setCriteria({ ...criteria, minPrice: e.target.value })
            }
            placeholder="e.g., 10"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Max Price */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Max Price (Million RS)
          </label>
          <input
            type="number"
            value={criteria.maxPrice}
            onChange={(e) =>
              setCriteria({ ...criteria, maxPrice: e.target.value })
            }
            placeholder="e.g., 100"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Min Bedrooms */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Min Bedrooms
          </label>
          <input
            type="number"
            value={criteria.minBeds}
            onChange={(e) =>
              setCriteria({ ...criteria, minBeds: e.target.value })
            }
            placeholder="e.g., 2"
            min="1"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Max Bedrooms */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Max Bedrooms
          </label>
          <input
            type="number"
            value={criteria.maxBeds}
            onChange={(e) =>
              setCriteria({ ...criteria, maxBeds: e.target.value })
            }
            placeholder="e.g., 5"
            min="1"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Date After */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Added After
          </label>
          <input
            type="date"
            value={criteria.dateAfter}
            onChange={(e) =>
              setCriteria({ ...criteria, dateAfter: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Date Before */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Added Before
          </label>
          <input
            type="date"
            value={criteria.dateBefore}
            onChange={(e) =>
              setCriteria({ ...criteria, dateBefore: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Postcode */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Postcode Area
          </label>
          <input
            type="text"
            value={criteria.postcode}
            onChange={(e) =>
              setCriteria({ ...criteria, postcode: e.target.value })
            }
            placeholder="e.g., CO3, GA8"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          🔍 Search Properties
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
        >
          🔄 Reset
        </button>
      </div>
    </form>
  );
};

export default SimpleSearchForm;
