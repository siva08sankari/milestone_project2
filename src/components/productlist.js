
import { useState } from 'react';

function AddProduct({ addProduct, products, deleteProduct }) {

    const [productId, setProductId] = useState();
    const [productName, setProductName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState();

    const handleSubmit = (event) => {
        event.preventDefault();

        const newProduct = {
            productId: productId,
            productName: productName,
            category: category,
            price: price
        };

        addProduct(newProduct);
    };

    return (
        <div>
            <h1>E-Commerce App</h1>
            <h2>Add Product</h2>

            <form className="basic-form" onSubmit={handleSubmit}>
                <label>Product ID</label>
                <input type="number" value={productId}
                    onChange={(event) => setProductId(Number(event.target.value))} />
                <br />

                <label>Product Name</label>
                <input type="text" value={productName}
                    onChange={(event) => setProductName(event.target.value)} />
                <br />

                <label>Category</label>
                <input type="text" value={category}
                    onChange={(event) => setCategory(event.target.value)} />
                <br />

                <label>Price</label>
                <input type="number" value={price}
                    onChange={(event) => setPrice(Number(event.target.value))} />
                <br />

                <button type="submit">Add Product</button>
            </form>

            <h2>Product Dashboard</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Product ID</th>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((p) => (
                        <tr key={p.productId}>
                            <td>{p.productId}</td>
                            <td>{p.productName}</td>
                            <td>{p.category}</td>
                            <td>{p.price}</td>
                            <td>
                                <button onClick={() => deleteProduct(p.productId)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AddProduct;
