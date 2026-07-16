import { useState } from "react";
import "./ChatBot.css";

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hi! I'm your CRM AI Assistant. Ask me anything, or click a question below."
    }
  ]);
  const [input, setInput] = useState("");

  const questions = [
    "How do I raise a complaint?",
    "How do I change my password?",
    "How do I update my profile?",
    "How can I contact support?",
    "How do I track my order?",
  ];

  const getAnswer = (rawQuestion) => {
    const question = rawQuestion.toLowerCase();

    if (question.includes("complaint") || question.includes("raise")) {
      return "To raise a complaint: Go to User Dashboard → Raise Complaint, fill in the priority and details, then click Submit.";
    }
    if (question.includes("password") || question.includes("security")) {
      return "To change your password: Go to Settings → Security section, enter your new password, and click Save Changes.";
    }
    if (question.includes("profile") || question.includes("name") || question.includes("update user")) {
      return "To update your profile: Go to Profile → click 'Edit Account Info' and modify your name, email, or contact number.";
    }
    if (question.includes("support") || question.includes("contact") || question.includes("help") || question.includes("representative")) {
      return "You can reach us at support@crmcompany.com or raise a ticket directly under the Support/Complaint tabs.";
    }
    if (question.includes("track") || question.includes("order") || question.includes("shipment")) {
      return "To track your orders: Click on the 'Orders' tab in your left sidebar to view delivery status (Delivered, Processing, Shipped).";
    }
    if (question.includes("return") || question.includes("refund") || question.includes("cancel")) {
      return "Products can be returned within 7 days. Go to Orders, select the item, and submit a refund/cancellation request.";
    }
    if (question.includes("payment") || question.includes("card") || question.includes("upi") || question.includes("net banking")) {
      return "We accept all major Credit/Debit Cards, UPI transfers, and Net Banking options securely.";
    }
    if (question.includes("delivery") || question.includes("shipping") || question.includes("days")) {
      return "Standard shipping takes 3-7 business days depending on your location. Tracking details are updated under Orders.";
    }
    if (question.includes("reward") || question.includes("points") || question.includes("loyalty")) {
      return "Loyalty reward points are automatically credited to your account upon successful order completions. You can view points in Dashboard.";
    }
    if (question.includes("feedback") || question.includes("rating")) {
      return "You can submit feedback to our AI engine under 'Submit Feedback' in the left menu to help us improve.";
    }
    if (question.includes("hi") || question.includes("hello") || question.includes("hey")) {
      return "Hello! How can I assist you with your CRM portal today?";
    }

    return "I found that interesting! If you need specific help with this, please raise a ticket under 'Raise Complaint' or contact support@crmcompany.com.";
  };

  const sendMessage = (question) => {
    const msg = question || input;
    if (!msg.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: msg },
      { sender: "bot", text: getAnswer(msg) },
    ]);
    setInput("");
  };

  return (
    <>
      <button
        className="chat-button"
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: "#6366f1",
          color: "white",
          border: "none",
          fontSize: "28px",
          boxShadow: "0 8px 24px rgba(99, 102, 241, 0.4)",
          cursor: "pointer",
          zIndex: 1000,
          transition: "transform 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
      >
        🤖
      </button>

      {open && (
        <div
          className="chat-box"
          style={{
            position: "fixed",
            bottom: "105px",
            right: "30px",
            width: "360px",
            height: "500px",
            backgroundColor: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            borderRadius: "20px",
            boxShadow: "var(--shadow-premium)",
            display: "flex",
            flexDirection: "column",
            zIndex: 1000,
            overflow: "hidden",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            className="chat-header"
            style={{
              padding: "16px",
              backgroundColor: "var(--primary)",
              color: "white",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            CRM AI Support Bot
          </div>

          <div
            className="chat-body"
            style={{
              flexGrow: 1,
              padding: "16px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                  backgroundColor: msg.sender === "user" ? "var(--primary)" : "var(--bg-tertiary)",
                  color: msg.sender === "user" ? "white" : "var(--text-primary)",
                  padding: "10px 14px",
                  borderRadius: msg.sender === "user" ? "16px 16px 2px 16px" : "16px 16px 16px 2px",
                  maxWidth: "80%",
                  fontSize: "13px",
                  lineHeight: "1.4",
                }}
              >
                {msg.text}
              </div>
            ))}

            <div className="mt-2 pt-2 border-top">
              <span className="small text-muted fw-bold d-block mb-2">Common Questions:</span>
              <div className="d-flex flex-wrap gap-2">
                {questions.map((q, index) => (
                  <button
                    key={index}
                    className="btn btn-sm btn-outline-secondary"
                    style={{ fontSize: "11px", borderRadius: "8px" }}
                    onClick={() => sendMessage(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className="chat-footer"
            style={{
              padding: "12px",
              borderTop: "1px solid var(--border-color)",
              display: "flex",
              gap: "8px",
            }}
          >
            <input
              type="text"
              className="form-control"
              placeholder="Ask anything..."
              style={{ fontSize: "13px", borderRadius: "8px" }}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              className="btn btn-primary btn-sm px-3"
              style={{ borderRadius: "8px" }}
              onClick={() => sendMessage()}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;