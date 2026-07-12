import { useEffect, useState } from "react";
import axios from "axios";

function Products() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    axios
      .get("http://localhost:8080/api/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const buyProduct = (product) => {

    const user = JSON.parse(localStorage.getItem("user"));

    const order = {
      userName: user.name,
      productName: product.productName,
      price: product.price,
      status: "Processing"
    };

    axios
      .post("http://localhost:8080/api/orders", order)
      .then(() => {
        alert("Order placed successfully.");
      })
      .catch(() => {
        alert("Failed to place order.");
      });
  };

  return (
    <div className="container mt-4">

      <h2 className="mb-4">Products</h2>

      <div className="row">

        {products.map((product) => (

          <div className="col-md-4 mb-4" key={product.id}>

            <div className="card shadow h-100">

              <div className="card-body">

                <h4>{product.productName}</h4>

                <p>
                  <strong>Category:</strong> {product.category}
                </p>

                <p>
                  <strong>Price:</strong> ₹{product.price}
                </p>

                <p>
                  <strong>Stock:</strong> {product.quantity}
                </p>

                <p>{product.description}</p>

                <button
                  className="btn btn-success w-100"
                  onClick={() => buyProduct(product)}
                >
                  Buy Now
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Products;