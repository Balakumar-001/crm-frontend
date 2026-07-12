function UserOrders() {
  return (
    <div className="container mt-4">

      <h1> My Orders</h1>

      <div className="card shadow mt-4">
        <div className="card-body">

          <table className="table">

           <thead>
  <tr>
    <th>Order ID</th>
    <th>Product Name</th>
    <th>Status</th>
    <th>Amount</th>
  </tr>
</thead>

           <tbody>
  <tr>
    <td>#1001</td>
    <td>Dell Inspiron 15 Laptop</td>
    <td className="text-success">Delivered</td>
    <td>₹1500</td>
  </tr>

  <tr>
    <td>#1002</td>
    <td>Logitech Wireless Mouse</td>
    <td className="text-warning">Processing</td>
    <td>₹2300</td>
  </tr>

  <tr>
    <td>#1003</td>
    <td>HP LaserJet Printer</td>
    <td className="text-primary">Shipped</td>
    <td>₹900</td>
  </tr>
</tbody>

          </table>

        </div>
      </div>

    </div>
  );
}

export default UserOrders;