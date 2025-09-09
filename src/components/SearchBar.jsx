import { ClipLoader } from "react-spinners";
function SearchBar({ query, setQuery, handleSearch, loading }) {
  return (
    <div className="max-w-xl mx-auto flex gap-2">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter book title..."
        className="flex-grow p-2 border rounded-xl focus:ring-2 focus:ring-black "
      />
      <button
        onClick={handleSearch}
        disabled={loading}
        className="bg-black text-white px-4 rounded-xl hover:bg-gray-700 cursor-pointer shadow-lg "
      >
        {loading ? <ClipLoader size={15} color="white" /> : "Search"}
      </button>
    </div>
  );
}

export default SearchBar;
