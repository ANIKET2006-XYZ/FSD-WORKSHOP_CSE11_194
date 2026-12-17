import { useState } from "react";
import "./apiTester.css";

function ApiTester() {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("http://localhost:3002/users");
  const [body, setBody] = useState("");
  const [response, setResponse] = useState("");
  const [status, setStatus] = useState("");

  const sendRequest = async () => {
    try {
      setResponse("Loading...");
      setStatus("");

      const options = {
        method: method,
        headers: {
          "Content-Type": "application/json"
        }
      };

      // Body is needed only for POST and PUT
      if (method === "POST" || method === "PUT") {
        options.body = body;
      }

      const res = await fetch(url, options);

      const data = await res.text();

      setStatus(`${res.status} ${res.statusText}`);

      try {
        const jsonData = JSON.parse(data);

        setResponse(
          JSON.stringify(jsonData, null, 2)
        );
      } catch {
        setResponse(data);
      }
    } catch (error) {
      setStatus("Request Failed");
      setResponse(error.message);
    }
  };

  return (
    <div className="api-container">

      {/* Header */}
      <div className="api-header">
        <h1>API Tester</h1>
        <p>Test your GET, POST, PUT and DELETE APIs</p>
      </div>

      {/* Request Section */}
      <div className="request-box">

        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="method-select"
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>

        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="http://localhost:3002/users"
          className="url-input"
        />

        <button
          onClick={sendRequest}
          className="send-button"
        >
          Send
        </button>

      </div>

      {/* Request Body */}
      {(method === "POST" || method === "PUT") && (
        <div className="body-section">

          <h2>Request Body</h2>

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={`{
  "name": "Aditya",
  "email": "aditya@example.com"
}`}
          />

        </div>
      )}

      {/* Response */}
      <div className="response-section">

        <div className="response-title">

          <h2>Response</h2>

          {status && (
            <span className="status">
              {status}
            </span>
          )}

        </div>

        <pre>
          {response ||
            "Send a request to see the response"}
        </pre>

      </div>

    </div>
  );
}

export default ApiTester;