import { createContext, useState, useContext } from "react";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {

    const [products, setProducts] = useState([]);

    const addProduct = (product) => {
        setProducts(prev => [...prev, product]);
    };

    const deleteProduct = (id) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    const updateProduct = (updatedProduct) => {
        setProducts(prev =>
            prev.map(p => (p.id === updatedProduct.id ? updatedProduct : p))
        );
    };

    return (
        <ProductContext.Provider
            value={{ products, addProduct, deleteProduct, updateProduct }}
        >
            {children}
        </ProductContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useProducts = () => useContext(ProductContext);