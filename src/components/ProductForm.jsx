import { useState } from "react";
import { useProducts } from "../context/ProductContext";

function ProductForm() {

    const { addProduct } = useProducts();

    const [form, setForm] = useState({
        name: "",
        price: "",
        category: "",
        rating: ""
    });

    const handleSubmit = (e) => {

        e.preventDefault();

        addProduct({
            ...form,
            id: Date.now()
        });

        setForm({
            name: "",
            price: "",
            category: "",
            rating: ""
        });
    };

    return (
        <form onSubmit={handleSubmit}>

            <input
                placeholder="Name"
                value={form.name}
                onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                }
            />

            <input
                placeholder="Price"
                value={form.price}
                onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                }
            />

            <input
                placeholder="Category"
                value={form.category}
                onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                }
            />

            <button type="submit">Add</button>

        </form>
    );
}

export default ProductForm;