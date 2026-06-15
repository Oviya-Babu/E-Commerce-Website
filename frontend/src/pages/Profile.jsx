import { useEffect, useState } from "react";
import api from "../api/api";

function Profile({ currentUser, onLogout }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await api.get("/orders/my-orders");
        setOrders(response.data.orders);
      } catch (err) {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  return (
    <section className="profile-page">
      <div className="section-header">
        <p>Your Account</p>
        <h1>Profile</h1>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          {currentUser?.name?.charAt(0).toUpperCase()}
        </div>

        <div>
          <p className="profile-label">Name</p>
          <h2>{currentUser?.name}</h2>

          <p className="profile-label">Email</p>
          <p>{currentUser?.email}</p>

          <button className="remove-button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="orders-panel">
        <h2>Recent Orders</h2>
        {loading && <p>Loading orders...</p>}
        {!loading && orders.length === 0 && <p>No orders placed yet.</p>}
        {orders.map((order) => (
          <article className="order-card" key={order._id}>
            <div>
              <strong>Order #{order._id.slice(-6).toUpperCase()}</strong>
              <p>{order.items.length} item(s)</p>
            </div>
            <div>
              <strong>Rs. {order.totalPrice}</strong>
              <p>{order.status}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Profile;
