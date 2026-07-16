import React, { useState, useEffect } from "react";
import UserSidebar from "../../components/UserSidebar";
import UserNavbar from "../../components/UserNavbar";
import axios from "axios";
import Swal from "sweetalert2";
import { FaStar } from "react-icons/fa";
import { getTranslation } from "../../utils/translate";

function UserFeedback() {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const t = getTranslation();

  useEffect(() => {
    // Populate from logged-in user session
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const u = JSON.parse(storedUser);
        setCustomerName(u.name || "");
        setCustomerEmail(u.email || "");
      } catch (e) {
        console.error("Failed to parse user details from session", e);
      }
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedbackText.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Feedback required",
        text: "Please write some feedback text before submitting.",
      });
      return;
    }

    try {
      const payload = {
        customerName,
        customerEmail,
        rating,
        feedbackText,
      };

      await axios.post("http://localhost:8080/api/feedbacks", payload);

      Swal.fire({
        icon: "success",
        title: "Thank you!",
        text: "Your feedback has been successfully submitted and analyzed by our AI system.",
        confirmButtonColor: "#4f46e5",
      });

      setFeedbackText("");
      setRating(5);
    } catch (error) {
      console.error("Error submitting feedback:", error);
      Swal.fire({
        icon: "error",
        title: "Submission failed",
        text: "Unable to submit feedback. Ensure backend is running.",
      });
    }
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <UserSidebar />
      <div className="flex-grow-1">
        <UserNavbar />
        <div className="container py-5 fade-in-page">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="premium-card bg-white p-5 shadow-lg">
                <div className="text-center mb-4">
                  <span className="premium-badge badge-primary mb-2">FEEDBACK MODULE</span>
                  <h1 className="fw-extrabold text-indigo-900">{t.aiCustomerFeedback}</h1>
                  <p className="text-muted">
                    {t.feedbackSubtext}
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-bold">{t.yourName}</label>
                      <input
                        type="text"
                        className="premium-input"
                        placeholder="John Doe"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold">{t.yourEmail}</label>
                      <input
                        type="email"
                        className="premium-input"
                        placeholder="john@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-12 text-center my-4">
                      <label className="form-label d-block fw-bold mb-2">{t.rating}</label>
                      <div className="d-flex justify-content-center gap-2">
                        {[...Array(5)].map((star, index) => {
                          const currentRating = index + 1;
                          return (
                            <label key={index}>
                              <input
                                type="radio"
                                name="rating"
                                value={currentRating}
                                style={{ display: "none" }}
                                onClick={() => setRating(currentRating)}
                              />
                              <FaStar
                                className="star-icon"
                                size={40}
                                color={
                                  currentRating <= (hover || rating)
                                    ? "#ffc107"
                                    : "#e4e5e9"
                                }
                                onMouseEnter={() => setHover(currentRating)}
                                onMouseLeave={() => setHover(null)}
                                style={{ cursor: "pointer", transition: "color 0.2s" }}
                              />
                            </label>
                          );
                        })}
                      </div>
                      <span className="d-block mt-2 text-muted fw-semibold">
                        {t.rating}: {rating} / 5
                      </span>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-bold">{t.yourDetailedFeedback}</label>
                      <textarea
                        rows="5"
                        className="premium-input"
                        placeholder="Tell us what you liked, what went wrong, or what can be improved..."
                        value={feedbackText}
                        onChange={(e) => setFeedbackText(e.target.value)}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12 text-center mt-4">
                      <button type="submit" className="premium-btn premium-btn-primary px-5 py-3">
                        {t.submitFeedbackBtn}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserFeedback;
