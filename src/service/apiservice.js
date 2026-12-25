import axios from "axios";

const API_URL = "http://localhost:5000";

export const checkStatus = () => {
    return axios.get(API_URL);
};

export const addcustomerToDB = (newCustomer) => {
    return axios.post(API_URL + "/Customers", newCustomer);
};

export const addproductToDB = (newProduct) => {
    return axios.post(API_URL + "/products", newProduct);
};

export const addorderToDB = (newOrder) => {
    return axios.post(API_URL + "/Orders", newOrder);
};

export const fetchAllCustomers = () => {
    return axios.get(API_URL + "/Customers");
};

export const fetchAllProducts = () => {
    return axios.get(API_URL + "/products");
};

export const fetchAllOrders = () => {
    return axios.get(API_URL + "/Orders");
};
