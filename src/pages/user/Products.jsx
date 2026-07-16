import React, { useEffect, useState } from "react";
import axios from "axios";
import UserSidebar from "../../components/UserSidebar";
import UserNavbar from "../../components/UserNavbar";
import Swal from "sweetalert2";
import { FaStar, FaTags, FaSearch, FaFilter } from "react-icons/fa";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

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
        console.error(err);
      });
  };

  const buyProduct = (product) => {
    const user = JSON.parse(localStorage.getItem("user")) || { name: "User", email: "" };

    Swal.fire({
      title: "Select Payment Option",
      html: `
        <div style="text-align: left; padding: 10px;">
          <p><strong>Item:</strong> ${product.productName}</p>
          <p><strong>Price:</strong> ₹${product.price.toLocaleString()}</p>
          <hr />
          <p>Please select your checkout option:</p>
        </div>
      `,
      icon: "info",
      showCancelButton: true,
      confirmButtonText: "💵 Cash on Delivery",
      cancelButtonText: "💳 Online Payment",
      confirmButtonColor: "#10b981",
      cancelButtonColor: "#3b82f6"
    }).then((result) => {
      let paymentMethod = "";
      if (result.isConfirmed) {
        paymentMethod = "Cash on Delivery";
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        paymentMethod = "Online Payment";
      } else {
        return;
      }

      const order = {
        userName: user.name,
        userEmail: user.email,
        productName: product.productName,
        price: product.price,
        status: "Processing",
        paymentMethod: paymentMethod
      };

      axios
        .post("http://localhost:8080/api/orders", order)
        .then(() => {
          Swal.fire("Order Placed", `Your order with ${paymentMethod} has been submitted successfully.`, "success");
        })
        .catch(() => {
          Swal.fire("Error", "Failed to submit order.", "error");
        });
    });
  };

  // Mock specs/image generation map based on name keywords
  const getProductImage = (name) => {
    const n = name.toLowerCase();
    if (n.includes("laptop")) return "💻";
    if (n.includes("phone") || n.includes("mobile")) return "📱";
    if (n.includes("printer")) return "🖨️";
    if (n.includes("headphone") || n.includes("audio")) return "🎧";
    if (n.includes("mouse") || n.includes("keyboard")) return "🖱️";
    return "📦";
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.productName.toLowerCase().includes(search.toLowerCase()) || 
                          p.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <UserSidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <UserNavbar />
        <div className="container-fluid p-4 fade-in-page">
          
          {/* E-Commerce Search & Filter Bar */}
          <div className="premium-card bg-white p-4 mb-4 shadow-sm border rounded-4">
            <div className="row g-3 align-items-center">
              <div className="col-md-5">
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <FaSearch className="text-muted" />
                  </span>
                  <input
                    type="text"
                    className="form-control border-start-0"
                    placeholder="Search brand, category, specifications..."
                    style={{ borderRadius: "0 8px 8px 0" }}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-7 d-flex gap-2 flex-wrap justify-content-md-end">
                <span className="text-muted d-flex align-items-center me-2 small fw-bold">
                  <FaFilter className="me-1" /> Category:
                </span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className={`btn btn-sm ${selectedCategory === cat ? "btn-primary" : "btn-outline-secondary"}`}
                    style={{ borderRadius: "20px", fontSize: "12px", padding: "6px 14px" }}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Store Grid */}
          <div className="row g-4">
            {filteredProducts.length === 0 ? (
              <div className="col-12 text-center py-5 text-muted">
                No matching products found. Please try a different query.
              </div>
            ) : (
              filteredProducts.map((p) => {
                const mrp = p.price * 1.35; // Mock MRP markup
                const discount = 26; // Mock discount percentage
                
                return (
                  <div className="col-lg-4 col-md-6" key={p.id}>
                    <div className="premium-card bg-white shadow-sm h-100 border p-3 d-flex flex-column justify-content-between rounded-4">
                      
                      {/* Product Visual Container */}
                      <div className="bg-light rounded-3 text-center py-5 mb-3 position-relative border" style={{ fontSize: "65px" }}>
                        {getProductImage(p.productName)}
                        <span className="position-absolute top-0 start-0 m-2 badge bg-danger" style={{ fontSize: "10px", borderRadius: "4px" }}>
                          Save {discount}%
                        </span>
                        {p.quantity < 10 && (
                          <span className="position-absolute top-0 end-0 m-2 badge bg-warning text-dark" style={{ fontSize: "10px", borderRadius: "4px" }}>
                            Only {p.quantity} Left
                          </span>
                        )}
                      </div>

                      {/* Details */}
                      <div>
                        <span className="text-primary small uppercase fw-bold" style={{ fontSize: "10px", letterSpacing: "0.05em" }}>
                          {p.category}
                        </span>
                        <h5 className="fw-extrabold text-dark mb-1 mt-1 text-truncate" title={p.productName}>
                          {p.productName}
                        </h5>
                        
                        {/* Rating */}
                        <div className="d-flex align-items-center gap-1 mb-2 text-warning" style={{ fontSize: "12px" }}>
                          <FaStar /><FaStar /><FaStar /><FaStar /><FaStar className="text-secondary" />
                          <span className="text-muted small ms-1">(4.2 Rating)</span>
                        </div>

                        {/* Price Area */}
                        <div className="d-flex align-items-baseline gap-2 mb-2">
                          <h4 className="fw-bold text-dark mb-0">₹{p.price.toLocaleString()}</h4>
                          <span className="text-muted text-decoration-line-through small">₹{Math.round(mrp).toLocaleString()}</span>
                        </div>

                        <p className="small text-muted mb-3" style={{ minHeight: "36px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                          {p.description || "High-performance enterprise hardware with full manufacturer warranty coverage."}
                        </p>
                        
                        <div className="d-flex gap-2 align-items-center mb-3">
                          <span className="badge bg-success bg-opacity-10 text-success small" style={{ fontSize: "10px" }}>Free Delivery</span>
                          <span className="badge bg-indigo bg-opacity-10 text-indigo-700 small" style={{ fontSize: "10px" }}>Top Rated</span>
                        </div>
                      </div>

                      {/* Buy Action */}
                      <button
                        className="premium-btn premium-btn-primary w-100 justify-content-center py-2.5 rounded-3"
                        onClick={() => buyProduct(p)}
                      >
                        <FaTags /> Place Order
                      </button>

                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Products;