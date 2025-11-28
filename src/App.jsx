import "./App.css";


function UIButton({ text, color="#2563eb", stripe=false }) {
  return (
    <button
      className={`ui-btn ${stripe ? "stripe" : ""}`}
      style={{ background: color }}
    >
      {text}
    </button>
  );
}

function UIInput({ placeholder="", stripe=false }) {
  return (
    <input
      className={`ui-input ${stripe ? "stripe" : ""}`}
      placeholder={placeholder}
    />
  );
}


function UICard({ title, color="#2563eb", stripe=false, children }) {
  return (
    <div
      className={`ui-card ${stripe ? "stripe" : ""}`}
      style={{ borderColor: color }}
    >
      <div className="card-title" style={{ color }}>
        {title}
      </div>
      {children}
    </div>
  );
}


export default function App() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      paddingTop: "20px"
    }}>
      
      {}
      <h2>Signup — Blue Theme</h2>

      <UICard title="Signup" color="#2563eb" stripe={true}>
        <UIInput placeholder="Your Name" stripe={true} />
        <br /><br />
        <UIButton text="Create Account" color="#2563eb" stripe={true} />
      </UICard>

      <UICard title="Offer" color="#10b981">
        <UIButton text="Upgrade" color="#10b981" />
        <UIButton text="Cancel" color="#ef4444" />
      </UICard>

      {}
      <h2 style={{ marginTop: "40px" }}>Page 2 — Orange Theme</h2>

      <UICard title="Contact" color="#f97316" stripe={true}>
        <UIInput placeholder="Message..." stripe={true} />
        <br /><br />
        <UIButton text="Send" color="#f97316" stripe={true} />
      </UICard>

      <UICard title="Profile" color="#8b5cf6">
        <UIButton text="Follow" color="#8b5cf6" />
        <UIButton text="Message" color="#ddd" />
      </UICard>

    </div>
  );
}
