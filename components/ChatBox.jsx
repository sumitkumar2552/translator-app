"use client";

import { useEffect, useState } from "react";
import AudioRecorder from "./AudioRecorder";

export default function ChatBox() {
  const [messages, setMessages] = useState([]);

  const [text, setText] = useState("");
  const [role, setRole] = useState("doctor");
  const [lang, setLang] = useState("Hindi");

  // Search states
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  // Summary state
  const [summary, setSummary] = useState("");

  // Load chat history on page load
  useEffect(() => {
    fetch("/api/message")
      .then((res) => res.json())
      .then((data) => setMessages(data));
  }, []);

  // Send message + Translation
  async function sendMessage() {
    if (!text) return;

    const res = await fetch("/api/message", {
      method: "POST",
      body: JSON.stringify({
        role,
        text,
        targetLang: lang,
      }),
    });

    const data = await res.json();

    setMessages([...messages, data]);
    setText("");
  }

  // Search messages
  async function handleSearch() {
    if (!search) return;

    const res = await fetch(`/api/search?q=${search}`);
    const data = await res.json();

    setSearchResults(data);
  }

  // Generate AI Summary
  async function generateSummary() {
    const res = await fetch("/api/summary", {
      method: "POST",
    });

    const data = await res.json();
    setSummary(data.summary);
  }

  return (
    <div style={{ marginTop: 20 }}>
      {/* Role + Language Selector */}
      <div style={{ marginBottom: 15 }}>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ padding: 8 }}
        >
          <option value="doctor">Doctor</option>
          <option value="patient">Patient</option>
        </select>

        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          style={{ padding: 8, marginLeft: 10 }}
        >
          <option>Hindi</option>
          <option>Spanish</option>
          <option>French</option>
        </select>
      </div>

      {/* Search Bar */}
      <div style={{ marginBottom: 15 }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search conversation..."
          style={{ padding: 8, width: "60%" }}
        />

        <button
          onClick={handleSearch}
          style={{
            padding: 8,
            marginLeft: 10,
            background: "blue",
            color: "white",
            borderRadius: 5,
          }}
        >
          🔍 Search
        </button>
      </div>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div
          style={{
            background: "#f9f9f9",
            padding: 10,
            marginBottom: 15,
            borderRadius: 8,
          }}
        >
          <h4>Search Results:</h4>
          {searchResults.map((m, i) => (
            <p key={i} style={{ fontSize: 13 }}>
              ✅ {m.originalText}
            </p>
          ))}
        </div>
      )}

      {/* Summary Button */}
      <button
        onClick={generateSummary}
        style={{
          padding: 10,
          marginBottom: 15,
          background: "green",
          color: "white",
          borderRadius: 6,
        }}
      >
        🧠 Generate AI Summary
      </button>

      {/* Summary Output */}
      {summary && (
        <div
          style={{
            background: "#f2f2f2",
            padding: 10,
            marginBottom: 15,
            borderRadius: 8,
          }}
        >
          <h4>Summary:</h4>
          <p>{summary}</p>
        </div>
      )}

      {/* Messages Window */}
      <div
        style={{
          border: "1px solid gray",
          height: 300,
          overflowY: "scroll",
          padding: 10,
          borderRadius: 8,
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              textAlign: m.role === "doctor" ? "right" : "left",
              marginBottom: 12,
            }}
          >
            {/* TEXT MESSAGE */}
            {m.originalText && <b>{m.originalText}</b>}

            {m.translatedText && (
              <p style={{ fontSize: 13, margin: 0 }}>
                {m.translatedText}
              </p>
            )}

            {/* AUDIO MESSAGE */}
            {m.audioUrl && (
              <audio controls style={{ marginTop: 5 }}>
                <source src={m.audioUrl} type="audio/webm" />
              </audio>
            )}
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div style={{ marginTop: 12 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
          style={{
            padding: 10,
            width: "70%",
            borderRadius: 6,
            border: "1px solid gray",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: 10,
            marginLeft: 10,
            background: "black",
            color: "white",
            borderRadius: 6,
          }}
        >
          Send
        </button>
      </div>

      {/* Audio Recorder (UPDATED WITH PROPS) */}
      <AudioRecorder messages={messages} setMessages={setMessages} />
    </div>
  );
}
