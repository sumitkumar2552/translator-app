"use client";

import { useState } from "react";

export default function AudioRecorder({ messages, setMessages }) {
  const [recording, setRecording] = useState(false);

  let mediaRecorder;
  let chunks = [];

  async function startRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    });

    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.start();
    setRecording(true);

    mediaRecorder.ondataavailable = (e) => {
      chunks.push(e.data);
    };

    mediaRecorder.onstop = async () => {
      const blob = new Blob(chunks, { type: "audio/webm" });

      // Upload to backend
      const formData = new FormData();
      formData.append("file", blob);

      const res = await fetch("/api/audio", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      setMessages([...messages, data]);
    };
  }

  function stopRecording() {
    mediaRecorder.stop();
    setRecording(false);
  }

  return (
    <div style={{ marginTop: 20 }}>
      {!recording ? (
        <button
          onClick={startRecording}
          style={{
            padding: 10,
            background: "red",
            color: "white",
            borderRadius: 6,
          }}
        >
          🎤 Start Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          style={{
            padding: 10,
            background: "gray",
            color: "white",
            borderRadius: 6,
          }}
        >
          ⏹ Stop Recording
        </button>
      )}
    </div>
  );
}
