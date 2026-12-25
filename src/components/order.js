
import { useState } from 'react';

function AddOrder({ addOrder, orders, deleteOrder }) {

    const [orderId, setOrderId] = useState();
    const [customerId, setCustomerId] = useState();
    const [productId, setProductId] = useState();
    const [status, setStatus] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        const newOrder = {
            orderId: orderId,
            customerId: customerId,
            productId: productId,
            status: status
        };

        addOrder(newOrder);
    };

    return (
        <div>
            <h1>E-Commerce App</h1>
            <h2>Add Order</h2>

            <form className="basic-form" onSubmit={handleSubmit}>
                <label>Order ID</label>
                <input type="number" value={orderId}
                    onChange={(event) => setOrderId(Number(event.target.value))} />
                <br />

                <label>Customer ID</label>
                <input type="number" value={customerId}
                    onChange={(event) => setCustomerId(Number(event.target.value))} />
                <br />

                <label>Product ID</label>
                <input type="number" value={productId}
                    onChange={(event) => setProductId(Number(event.target.value))} />
                <br />

                <label>Order Status</label>
                <select value={status}
                    onChange={(event) => setStatus(event.target.value)}>
                    <option>Pending</option>
                    <option>Processing</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                </select>
                <br />

                <button type="submit">Add Order</button>
            </form>

            <h2>Order Dashboard</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer ID</th>
                        <th>Product ID</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.map((o) => (
                        <tr key={o.orderId}>
                            <td>{o.orderId}</td>
                            <td>{o.customerId}</td>
                            <td>{o.productId}</td>
                            <td>{o.status}</td>
                            <td>
                                <button onClick={() => deleteOrder(o.orderId)}>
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

export default AddOrder;
