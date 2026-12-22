
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Orders = () => {
    const [allOrders, setAllOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await axios.get(
                    "http://https://zerodha-clone-by-mahi.onrender.com/allOrders",
                    { withCredentials: true }
                );

                setAllOrders(res.data);
            } catch (err) {
                console.error("Error fetching orders:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to fetch orders."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="orders">
                <p>Loading orders...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="orders">
                <p>{error}</p>
            </div>
        );
    }

    if (allOrders.length === 0) {
        return (
            <div className="orders">
                <div className="no-orders">
                    <p>You haven't placed any orders yet.</p>

                    <Link to="/" className="btn">
                        Get Started
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="orders">
            <h3>Order History ({allOrders.length})</h3>

            <div className="order-table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Stock</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Mode</th>
                            <th>Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {allOrders.map((order) => (
                            <tr key={order._id}>
                                <td>{order.name}</td>

                                <td>{order.qty}</td>

                                <td>
                                    ₹{Number(order.price).toFixed(2)}
                                </td>

                                <td>
                                    <span
                                        className={
                                            order.mode === "BUY"
                                                ? "profit"
                                                : "loss"
                                        }
                                    >
                                        {order.mode}
                                    </span>
                                </td>

                                <td>
                                    {order.createdAt
                                        ? new Date(order.createdAt).toLocaleString("en-IN")
                                        : "N/A"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Orders;
