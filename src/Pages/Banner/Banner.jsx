import { IoClose } from "react-icons/io5";
import Tags from "../Tags/Tags";

const Banner = ({
  tags,
  search,
  setSearch,
  handleSearch,
  sortType,
  handleSortChange,
}) => {
  const handleClearSearch = () => {
    setSearch("");
  };
  return (
    <div className="py-4">
      <form
        onSubmit={handleSearch}
        className="flex flex-wrap justify-center gap-2"
      >
        <div className="relative flex items-center">
          <input
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-base-200 outline-2 relative outline-red-300 rounded-lg shadow-md p-2 w-48 block lg:flex lg:w-[500px]"
            type="text"
            placeholder="Search by tag..."
          />
          {search && (
            <button
              onClick={handleClearSearch}
              className="absolute right-24 bg-transparent cursor-pointer"
            >
              <IoClose />
            </button>
          )}
          <button className="btn btn-primary">Search</button>
        </div>
        {/* 🟡 Sort Dropdown */}
        <select
          className="ml-2 border px-2 py-1 rounded"
          value={sortType}
          onChange={handleSortChange}
        >
          <option value="">Sort</option>
          <option value="popularity">Popularity (High to Low)</option>
        </select>
      </form>

      {/* Show results */}
      <Tags tags={tags} />
    </div>
  );
};

export default Banner;
