function SearchBar({ search, setSearch, onSearch }) {
    const handleSubmit = (event) => {
        event.preventDefault();
        onSearch();
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Que anime quieres ver???"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            <button type="submit">
                buscar papoi!!!
            </button>
        </form>
    );
}

export default SearchBar;