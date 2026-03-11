function SearchBar({ search, setSearch }) {
  return (
    <input
      placeholder="Search by title, company or location..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search"
    />
  );
}

export default SearchBar;
