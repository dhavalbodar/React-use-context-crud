import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductContext";
import { useCallback } from "react";

function ProductTable({ products }) {

    const { deleteProduct } = useProducts();
    const { user } = useAuth();

    const handleDelete = useCallback((id) => {
        deleteProduct(id);
    }, [deleteProduct]);

    return (
        <table border="1">

            <thead>
                <tr>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>

                {products.map(product => (
                    <tr key={product.id}>

                        <td>{product.name}</td>
                        <td>{product.price}</td>
                        <td>{product.category}</td>

                        <td>

                            {user.role === "admin" && (
                                <button
                                    onClick={() => handleDelete(product.id)}
                                >
                                    Delete
                                </button>
                            )}

                        </td>

                    </tr>
                ))}

            </tbody>

        </table>
    );
}

export default ProductTable;