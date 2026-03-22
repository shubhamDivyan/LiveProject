function Searchbar({ search, setSearch }) {
  return (
    <>
      <input
        type="text"
        name="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </>
  );
}
export default Searchbar;
