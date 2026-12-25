
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import AddCustomer from './components/addcustomer';
import AddProduct from './components/productlist';
import AddOrder from './components/order';


import {
    checkStatus,
    addcustomerToDB,
    addproductToDB,
    addorderToDB,
    fetchAllCustomers,
    fetchAllProducts,
    fetchAllOrders,
} from './service/apiservice';

function App() {

    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            await checkStatus();

            const customerResult = await fetchAllCustomers();
            const productResult = await fetchAllProducts();
            const orderResult = await fetchAllOrders();

            setCustomers(customerResult.data);
            setProducts(productResult.data);
            setOrders(orderResult.data);

        } catch (error) {
            console.log("Error loading data:", error);
        }
    };

    const addCustomer = async (newCustomer) => {
        try {
            await addcustomerToDB(newCustomer);
            const result = await fetchAllCustomers();
            setCustomers(result.data);
        } catch (error) {
            console.log("Error adding customer:", error);
        }
    };

    const addProduct = async (newProduct) => {
        try {
            await addproductToDB(newProduct);
            const result = await fetchAllProducts();
            setProducts(result.data);
        } catch (error) {
            console.log("Error adding product:", error);
        }
    };

    const addOrder = async (newOrder) => {
        try {
            await addorderToDB(newOrder);
            const result = await fetchAllOrders();
            setOrders(result.data);
        } catch (error) {
            console.log("Error adding order:", error);
        }
    };

    const deleteCustomer = (id) => {
        setCustomers(customers.filter(c => c.customerId !== id));
    };

    const deleteProduct = (id) => {
        setProducts(products.filter(p => p.productId !== id));
    };

    const deleteOrder = (id) => {
        setOrders(orders.filter(o => o.orderId !== id));
    };

    return (
        <BrowserRouter>
            <h1>E-Commerce Application</h1>

            <nav>
                <Link to="/customer">Customer</Link> {" | "}
                <Link to="/product">Product</Link> {" | "}
                <Link to="/order">Order</Link>
            </nav>

            <Routes>
                <Route path="/" element={<h2>Welcome to E-Commerce</h2>} />

                <Route path="/customer" element={
                    <AddCustomer
                        addCustomer={addCustomer}
                        customers={customers}
                        deleteCustomer={deleteCustomer}
                    />
                } />

                <Route path="/product" element={
                    <AddProduct
                        addProduct={addProduct}
                        products={products}
                        deleteProduct={deleteProduct}
                    />
                } />

                <Route path="/order" element={
                    <AddOrder
                        addOrder={addOrder}
                        orders={orders}
                        deleteOrder={deleteOrder}
                    />
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default App;