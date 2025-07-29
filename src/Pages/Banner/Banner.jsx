import Tags from "../Tags/Tags";

const Banner = ({ tags, search, setSearch, handleSearch }) => {
  return (
    <div className="py-4">
      <form onSubmit={handleSearch} className="flex justify-center gap-2">
        <input
          name="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-base-200 outline-2 outline-red-300 rounded-lg shadow-md p-2 w-48 block lg:flex lg:w-[500px]"
          type="text"
          placeholder="Search by tag..."
        />
        <button className="btn btn-primary">Search</button>
        <fieldset className="fieldset hidden lg:flex">
          <select defaultValue="All" className="select">
            <option disabled={false}>All</option>
            <option>Search By Popularity</option>
          </select>
        </fieldset>
      </form>

      {/* Show results */}
      <Tags tags={tags} />
    </div>
  );
};

export default Banner;
