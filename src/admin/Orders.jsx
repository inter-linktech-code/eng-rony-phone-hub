import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import "./Orders.css";

function Orders() {
  const { orders, updateOrderStatus } = useContext(OrderContext);

  return (
    <div className="orders-page">

      <h2>Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <div className="orders-list">

          {orders.map((o) => (
            <div key={o.id} className="order-card">

              <h3>Order #{o.id}</h3>

              <p><b>Date:</b> {o.date}</p>

              <p><b>Status:</b> {o.status}</p>

              <p><b>Items:</b></p>

              <ul>
                {o.items.map((item, i) => (
                  <li key={i}>
                    {item.name} - UGX {item.price}
                  </li>
                ))}
              </ul>

              <p><b>Total:</b> UGX {o.total}</p>

              <select
                value={o.status}
                onChange={(e) =>
                  updateOrderStatus(o.id, e.target.value)
                }
              >
                <option value="pending">Pending</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
              </select>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Orders;