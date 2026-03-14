import { useState, useMemo } from "react";
import { useProducts } from "../context/ProductContext";
import useDebounce from "../hooks/useDebounce";

import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import ProductTable from "../components/ProductTable";
import ProductForm from "../components/ProductForm";

function Products() {

    const { products } = useProducts();

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    const debouncedSearch = useDebounce(search, 500);

    const categories = useMemo(() => {
        let categoriesList = products.reduce((acc, cur) => {
            if (!acc[cur.category]) {
                acc[cur.category] = true;
            }
            return acc;
        }, {})
        console.log("categoriesList", categoriesList, Object.keys(categoriesList));
        return products.length === 0 ? [] : Object.keys(categoriesList);
    }, [products]);
    const filteredProducts = useMemo(() => {

        return products.filter(p => {

            const matchSearch = p.name
                .toLowerCase()
                .includes(debouncedSearch.toLowerCase());

            const matchCategory =
                !category || p.category === category;

            return matchSearch && matchCategory;
        });

    }, [products, debouncedSearch, category]);

    return (
        <div>
            <h2>Products</h2>
            <SearchBar search={search} setSearch={setSearch} />
            <FilterBar
                category={category}
                setCategory={setCategory}
                categories={categories}
            />
            <ProductForm />
            <ProductTable products={filteredProducts} />
        </div>
    );
}

export default Products;