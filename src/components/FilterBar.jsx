function FilterBar({ category, setCategory, categories = [] }) {

    return (
        <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
        >
            <option value="">All</option>
            {categories.map((cat) => (
                <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
            ))}
        </select>
    );
}

export default FilterBar;