import { useState } from "react";
import "./ChatBot.css";

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hi! I'm your CRM AI Assistant. Click a question below or type your own."
    }
  ]);

  const [input, setInput] = useState("");

  const questions = [
    "How do I raise a complaint?",
    "How do I change my password?",
    "How do I update my profile?",
    "How can I contact support?",
    "How do I track my order?",
    "What is the return policy?",
    "How do I cancel my order?",
    "What payment methods are accepted?",
    "How long does delivery take?",
    "How do reward points work?"
  ];

  const getAnswer = (question) => {
    switch (question) {
      case "How do I raise a complaint?":
        return "Go to User Dashboard → Raise Complaint → Fill the form → Click Submit Complaint.";

      case "How do I change my password?":
        return "Go to Settings → Enter a new password → Click Save Changes.";

      case "How do I update my profile?":
        return "Go to Profile → Edit your information → Save.";

      case "How can I contact support?":
        return "Open the Support page or raise a complaint.";

      case "How do I track my order?":
        return "Open Orders in your dashboard to check the latest status.";

      case "What is the return policy?":
        return "Products can be returned within 7 days if eligible.";

      case "How do I cancel my order?":
        return "Go to Orders → Select the order → Click Cancel.";

      case "What payment methods are accepted?":
        return "We support UPI, Debit Card, Credit Card and Net Banking.";

      case "How long does delivery take?":
        return "Delivery usually takes 3–7 business days.";

      case "How do reward points work?":
        return "Reward points are earned on every purchase and can be redeemed later.";

      default:
        return "I'm still learning. Please contact customer support for more details.";
    }
  };

  const sendMessage = (question) => {
    const msg = question || input;

    if (!msg.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: msg,
      },
      {
        sender: "bot",
        text: getAnswer(msg),
      },
    ]);

    setInput("");
  };

  return (
    <>
      <button
        className="chat-button"
        onClick={() => setOpen(!open)}
      >
        🤖
      </button>

      {open && (
        <div className="chat-box">

          <div className="chat-header">
            AI Customer Support
          </div>

          <div className="chat-body">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.sender === "user"
                    ? "user-message"
                    : "bot-message"
                }
              >
                {msg.text}
              </div>
            ))}

            <hr />

            <h6>Popular Questions</h6>

            {questions.map((q, index) => (
              <button
                key={index}
                className="question-btn"
                onClick={() => sendMessage(q)}
              >
                {q}
              </button>
            ))}

          </div>

          <div className="chat-footer">

            <input
              type="text"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button onClick={() => sendMessage()}>
              Send
            </button>

          </div>

        </div>
      )}
    </>
  );
}

export default ChatBot;