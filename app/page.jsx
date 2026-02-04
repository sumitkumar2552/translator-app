export default function Home() {
  return (
    <div style={{ padding: 40 }}>
      <h1>🏥 Doctor–Patient Translator</h1>
      <p>Real-time translation chat app.</p>

      <a
        href="/chat"
        style={{
          padding: 12,
          background: "black",
          color: "white",
          borderRadius: 8,
          display: "inline-block",
          marginTop: 20,
        }}
      >
        Go to Chat →
      </a>
    </div>
  );
}
