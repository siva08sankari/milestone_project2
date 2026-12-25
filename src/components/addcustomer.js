
import { useState } from 'react';

function AddCustomer({ addCustomer, customers, deleteCustomer }) {

    const [customerId, setCustomerId] = useState();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [city, setCity] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        const newCustomer = {
            customerId: customerId,
            name: name,
            email: email,
            city: city
        };

        addCustomer(newCustomer);
    };

    return (
        <div>
            <h1>E-Commerce App</h1>
            <h2>Add Customer</h2>

            <form className="basic-form" onSubmit={handleSubmit}>
                <label>Customer ID</label>
                <input type="number" value={customerId}
                    onChange={(event) => setCustomerId(Number(event.target.value))} />
                <br />

                <label>Customer Name</label>
                <input type="text" value={name}
                    onChange={(event) => setName(event.target.value)} />
                <br />

                <label>Customer Email</label>
                <input type="email" value={email}
                    onChange={(event) => setEmail(event.target.value)} />
                <br />

                <label>Customer City</label>
                <input type="text" value={city}
                    onChange={(event) => setCity(event.target.value)} />
                <br />

                <button type="submit">Add Customer</button>
            </form>

            <h2>Customer Dashboard</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Customer ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((c) => (
                        <tr key={c.customerId}>
                            <td>{c.customerId}</td>
                            <td>{c.name}</td>
                            <td>{c.email}</td>
                            <td>{c.city}</td>
                            <td>
                                <button onClick={() => deleteCustomer(c.customerId)}>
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

export default AddCustomer;
