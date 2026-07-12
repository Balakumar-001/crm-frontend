import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

function Products() {

  const [products, setProducts] = useState([]);

  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios
      .get("http://localhost:8080/api/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => console.log(err));
  };

  const addProduct = () => {

    if (
      !productName ||
      !category ||
      !price ||
      !quantity ||
      !description
    ) {
      alert("Please fill all fields.");
      return;
    }

    const product = {
      productName,
      category,
      price,
      quantity,
      description
    };

    axios
      .post("http://localhost:8080/api/products", product)
      .then(() => {

        alert("Product Added Successfully!");

        setProductName("");
        setCategory("");
        setPrice("");
        setQuantity("");
        setDescription("");

        fetchProducts();

      })
      .catch((err) => console.log(err));
  };

  const deleteProduct = (id) => {

    if (!window.confirm("Delete this product?")) {
      return;
    }

    axios
      .delete(`http://localhost:8080/api/products/${id}`)
      .then(() => {
        fetchProducts();
      })
      .catch((err) => console.log(err));
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">
            Product Management
          </h2>

          {/* Statistics */}

          <div className="row mb-4">

            <div className="col-md-4">

              <div className="card bg-primary text-white shadow p-3">

                <h1>{products.length}</h1>

                <h5>Total Products</h5>

              </div>

            </div>

          </div>

          {/* Add Product */}

          <div className="card shadow p-4 mb-4">

            <div className="row g-3">

              <div className="col-md-4">

                <input
                  className="form-control"
                  placeholder="Product Name"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                />

              </div>

              <div className="col-md-4">

                <input
                  className="form-control"
                  placeholder="Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />

              </div>

              <div className="col-md-4">

                <input
                  type="number"
                  className="form-control"
                  placeholder="Price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />

              </div>

              <div className="col-md-4">

                <input
                  type="number"
                  className="form-control"
                  placeholder="Quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />

              </div>

              <div className="col-md-8">

                <input
                  className="form-control"
                  placeholder="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />

              </div>

              <div className="col-md-12">

                <button
                  className="btn btn-success"
                  onClick={addProduct}
                >
                  Add Product
                </button>

              </div>

            </div>

          </div>

          {/* Product Table */}

          <div className="card shadow p-4">

            <table className="table table-bordered table-hover">

              <thead className="table-dark">

                <tr>

                  <th>ID</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Description</th>
                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {products.map((product) => (

                  <tr key={product.id}>

                    <td>{product.id}</td>
                    <td>{product.productName}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price}</td>
                    <td>{product.quantity}</td>
                    <td>{product.description}</td>

                    <td>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteProduct(product.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </>
  );
}

export default Products;