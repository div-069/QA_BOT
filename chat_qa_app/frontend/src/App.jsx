import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [newQA, setNewQA] = useState({ question: "", answer: "" });
  const [status, setStatus] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    const userMsg = { sender: "user", text: input };
    setMessages([...messages, userMsg]);

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      const botMsg = { sender: "bot", text: data.reply };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
    }

    setInput("");
  };

  const addQAPair = async () => {
    if (!newQA.question || !newQA.answer) return;

    try {
      const res = await fetch("http://127.0.0.1:8000/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newQA),
      });
      const data = await res.json();
      setStatus(data.message);
      setNewQA({ question: "", answer: "" });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Chat Application with Q/A</h2>

      {/* Chat Box */}
      <div className="card mb-3" style={{ height: "300px", overflowY: "auto" }}>
        <div className="card-body">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`mb-2 text-${m.sender === "user" ? "end" : "start"}`}
            >
              <span
                className={`badge rounded-pill ${
                  m.sender === "user" ? "bg-primary" : "bg-success"
                }`}
              >
                {m.sender === "user" ? "You" : "Bot"}
              </span>{" "}
              {m.text}
            </div>
          ))}
        </div>
      </div>

      {/* Message Input */}
      <div className="input-group mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button className="btn btn-primary" onClick={sendMessage}>
          Send
        </button>
      </div>

      <hr />

      {/* Add new Q/A */}
      <h4>Add New Q/A Pair</h4>
      <div className="row mb-2">
        <div className="col-md-6 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Question"
            value={newQA.question}
            onChange={(e) => setNewQA({ ...newQA, question: e.target.value })}
          />
        </div>
        <div className="col-md-6 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Answer"
            value={newQA.answer}
            onChange={(e) => setNewQA({ ...newQA, answer: e.target.value })}
          />
        </div>
      </div>
      <button className="btn btn-success mb-3" onClick={addQAPair}>
        Add Q/A
      </button>

      {status && <div className="alert alert-info">{status}</div>}
    </div>
  );
}

export default App;
