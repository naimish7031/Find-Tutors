import { useState } from "react";

const gradientStyle = {
  background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f2027 100%)",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "'DM Sans', sans-serif",
  padding: "20px",
};

const glassCard = {
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "24px",
  padding: "40px",
  width: "100%",
  maxWidth: "480px",
  boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
};

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,0.12)",
  background: "rgba(255,255,255,0.07)",
  color: "#fff",
  fontSize: "15px",
  outline: "none",
  marginBottom: "14px",
  boxSizing: "border-box",
  transition: "border 0.2s",
};

const labelStyle = {
  color: "rgba(255,255,255,0.55)",
  fontSize: "12px",
  fontWeight: "600",
  letterSpacing: "0.08em",
  marginBottom: "6px",
  display: "block",
  textTransform: "uppercase",
};

const submitBtn = {
  width: "100%",
  padding: "15px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "700",
  cursor: "pointer",
  marginTop: "8px",
  letterSpacing: "0.02em",
  transition: "opacity 0.2s, transform 0.1s",
};

function RoleCard({ icon, title, subtitle, selected, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        flex: 1,
        padding: "22px 16px",
        borderRadius: "16px",
        border: selected
          ? "2px solid #818cf8"
          : "2px solid rgba(255,255,255,0.1)",
        background: selected
          ? "rgba(99,102,241,0.18)"
          : "rgba(255,255,255,0.04)",
        cursor: "pointer",
        textAlign: "center",
        transition: "all 0.2s ease",
        transform: selected ? "scale(1.03)" : "scale(1)",
        boxShadow: selected ? "0 0 0 4px rgba(129,140,248,0.15)" : "none",
      }}
    >
      <div style={{ fontSize: "36px", marginBottom: "10px" }}>{icon}</div>
      <div
        style={{
          color: selected ? "#a5b4fc" : "#fff",
          fontWeight: "700",
          fontSize: "16px",
          marginBottom: "4px",
        }}
      >
        {title}
      </div>
      <div
        style={{
          color: "rgba(255,255,255,0.45)",
          fontSize: "12px",
          lineHeight: "1.5",
        }}
      >
        {subtitle}
      </div>
    </div>
  );
}

function ParentForm() {
  return (
    <>
      <div>
        <label style={labelStyle}>Parent Ka Naam</label>
        <input style={inputStyle} placeholder="Jaise: Ramesh Kumar" />
      </div>
      <div>
        <label style={labelStyle}>Email</label>
        <input style={inputStyle} type="email" placeholder="aapka@email.com" />
      </div>
      <div>
        <label style={labelStyle}>Phone Number</label>
        <input style={inputStyle} type="tel" placeholder="+91 98765 43210" />
      </div>
      <div>
        <label style={labelStyle}>Bachche Ka Class</label>
        <select
          style={{ ...inputStyle, marginBottom: "14px" }}
        >
          <option value="" style={{ background: "#1e293b" }}>
            Class select karein
          </option>
          {[...Array(12)].map((_, i) => (
            <option key={i + 1} value={i + 1} style={{ background: "#1e293b" }}>
              Class {i + 1}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label style={labelStyle}>Subject (jisme tutor chahiye)</label>
        <input style={inputStyle} placeholder="Jaise: Maths, Science, English" />
      </div>
      <div>
        <label style={labelStyle}>Password</label>
        <input style={inputStyle} type="password" placeholder="••••••••" />
      </div>
    </>
  );
}

function TutorForm() {
  return (
    <>
      <div>
        <label style={labelStyle}>Aapka Naam</label>
        <input style={inputStyle} placeholder="Jaise: Priya Sharma" />
      </div>
      <div>
        <label style={labelStyle}>Email</label>
        <input style={inputStyle} type="email" placeholder="aapka@email.com" />
      </div>
      <div>
        <label style={labelStyle}>Phone Number</label>
        <input style={inputStyle} type="tel" placeholder="+91 98765 43210" />
      </div>
      <div>
        <label style={labelStyle}>Qualification</label>
        <input style={inputStyle} placeholder="Jaise: B.Tech, B.Sc, BA" />
      </div>
      <div>
        <label style={labelStyle}>Subjects Jo Padhate Hain</label>
        <input style={inputStyle} placeholder="Jaise: Physics, Chemistry" />
      </div>
      <div>
        <label style={labelStyle}>Hourly Rate (₹)</label>
        <input style={inputStyle} type="number" placeholder="Jaise: 200" />
      </div>
      <div>
        <label style={labelStyle}>Password</label>
        <input style={inputStyle} type="password" placeholder="••••••••" />
      </div>
    </>
  );
}

export default function RegisterPage() {
  const [role, setRole] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div style={gradientStyle}>
        <div style={{ ...glassCard, textAlign: "center" }}>
          <div style={{ fontSize: "64px", marginBottom: "16px" }}>🎉</div>
          <h2
            style={{
              color: "#a5b4fc",
              fontSize: "26px",
              fontWeight: "800",
              marginBottom: "10px",
            }}
          >
            Registration Ho Gayi!
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: "1.7" }}>
            Aapko{" "}
            <strong style={{ color: "#fff" }}>
              {role === "parent" ? "Parent" : "Tutor"}
            </strong>{" "}
            ke roop mein register kar liya gaya hai.
            <br />
            Email verify karein aur login karein.
          </p>
          <button
            style={{ ...submitBtn, marginTop: "24px" }}
            onClick={() => {
              setRole(null);
              setSubmitted(false);
            }}
          >
            Wapas Jaayein
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800&display=swap"
        rel="stylesheet"
      />
      <div style={gradientStyle}>
        {/* Background blobs */}
        <div
          style={{
            position: "fixed",
            top: "-100px",
            left: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "rgba(99,102,241,0.15)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "fixed",
            bottom: "-80px",
            right: "-80px",
            width: "350px",
            height: "350px",
            borderRadius: "50%",
            background: "rgba(139,92,246,0.12)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />

        <div style={glassCard}>
          {/* Logo/Brand */}
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "6px",
              }}
            >
              <span style={{ fontSize: "28px" }}>📚</span>
              <span
                style={{
                  color: "#fff",
                  fontSize: "22px",
                  fontWeight: "800",
                  letterSpacing: "-0.5px",
                }}
              >
                Find<span style={{ color: "#818cf8" }}>Tutors</span>
              </span>
            </div>
            <p
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: "13px",
                margin: 0,
              }}
            >
              Naya account banayein
            </p>
          </div>

          {/* Role Selection */}
          <div style={{ marginBottom: "28px" }}>
            <p
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "14px",
                fontWeight: "600",
                textAlign: "center",
                marginBottom: "14px",
              }}
            >
              Aap kaun hain? 👇
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              <RoleCard
                icon="👨‍👩‍👧"
                title="Parent"
                subtitle="Apne bachche ke liye tutor dhundhna hai"
                selected={role === "parent"}
                onClick={() => setRole("parent")}
              />
              <RoleCard
                icon="👨‍🏫"
                title="Tutor"
                subtitle="Bachcho ko padhana chahta/chahti hoon"
                selected={role === "tutor"}
                onClick={() => setRole("tutor")}
              />
            </div>
          </div>

          {/* Dynamic Form */}
          {role && (
            <div
              style={{
                animation: "fadeIn 0.3s ease",
              }}
            >
              <style>{`
                @keyframes fadeIn {
                  from { opacity: 0; transform: translateY(10px); }
                  to { opacity: 1; transform: translateY(0); }
                }
                input::placeholder, select::placeholder { color: rgba(255,255,255,0.3); }
                input:focus, select:focus {
                  border-color: rgba(129,140,248,0.6) !important;
                  background: rgba(255,255,255,0.1) !important;
                }
                select option { background: #1e293b; color: white; }
              `}</style>

              <div
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                  paddingTop: "24px",
                  marginBottom: "16px",
                }}
              >
                <p
                  style={{
                    color: "#a5b4fc",
                    fontSize: "13px",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "16px",
                  }}
                >
                  {role === "parent" ? "👨‍👩‍👧 Parent Details" : "👨‍🏫 Tutor Details"}
                </p>
                {role === "parent" ? <ParentForm /> : <TutorForm />}
              </div>

              <button
                style={submitBtn}
                onMouseOver={(e) => (e.target.style.opacity = "0.88")}
                onMouseOut={(e) => (e.target.style.opacity = "1")}
                onClick={() => setSubmitted(true)}
              >
                Register Karein →
              </button>
            </div>
          )}

          {!role && (
            <p
              style={{
                color: "rgba(255,255,255,0.3)",
                fontSize: "13px",
                textAlign: "center",
                marginTop: "8px",
              }}
            >
              Pehle upar se apna role choose karein
            </p>
          )}

          <p
            style={{
              color: "rgba(255,255,255,0.35)",
              fontSize: "13px",
              textAlign: "center",
              marginTop: "20px",
            }}
          >
            Pehle se account hai?{" "}
            <span style={{ color: "#818cf8", cursor: "pointer", fontWeight: "600" }}>
              Login karein
            </span>
          </p>
        </div>
      </div>
    </>
  );
}
