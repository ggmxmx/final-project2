import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { auth } from "../firebase"; // Import your auth instance
import { onAuthStateChanged } from "firebase/auth";

function OrderPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        // No user logged in, redirect to login
        console.log("No user logged in - redirecting to login");
        navigate('/login');
        return;
      }

      // User is logged in, get their token
      try {
        const token = await user.getIdToken();
        
        const response = await axios.get("http://localhost:4000/api/orders", {
          headers: {
            Authorization: `Bearer ${token}` 
          }
        });
        
        setOrders(response.data);
        console.log("Fetched orders:", response.data);
        
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [navigate]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Orders</h1>
      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <ul>
          {orders.map((order) => (
            <li key={order._id} style={{border: "1px solid black", margin: "10px", padding: "10px", borderRadius: "10px"}}>
              <p>Order ID: {order._id}</p>
              <p>Items: {order.items.map(item => item.title).join(', ')}</p>
              <p>Total Price: ${order.total}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default OrderPage;