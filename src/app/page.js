"use client";

import { useState, useEffect } from "react";

function fmt(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString();
}

export default function Home() {
  const [status, setStatus] = useState(null);
  const [lastResult, setLastResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load seen count on mount
  useEffect(() => {
    fetch("/api/status")
      .then((r) => r.json())
      .then(setStatus)
      .catch(() => {});
  }, []);

  async function runCheck() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/check", { method: "POST" });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setLastResult(data);
      // refresh status
      const s = await fetch("/api/status").then((r) => r.json());
      setStatus(s);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.main}>
      <div style={styles.card}>
        <h1 style={styles.title}>Devsinc Job Monitor</h1>
        <p style={styles.sub}>
          Watching for <strong>Associate Software Engineer</strong> roles in <strong>Lahore</strong> at{" "}
          <a
            href="https://apply.workable.com/devsinc-17/"
            target="_blank"
            rel="noreferrer"
            style={styles.link}
          >
            Devsinc
          </a>
          . Alerts sent to{" "}
          <strong>{process.env.NEXT_PUBLIC_ALERT_EMAIL || "buttabdullah117@gmail.com"}</strong>.
        </p>

        <div style={styles.statsRow}>
          <Stat label="Seen Job IDs" value={status?.seenCount ?? "…"} />
          <Stat
            label="Auto-check interval"
            value={`Every ${process.env.NEXT_PUBLIC_INTERVAL || "30"} min`}
          />
        </div>

        <button
          style={{ ...styles.btn, opacity: loading ? 0.6 : 1 }}
          onClick={runCheck}
          disabled={loading}
        >
          {loading ? "Checking…" : "▶ Run Check Now"}
        </button>

        {error && <p style={styles.error}>⚠ {error}</p>}

        {lastResult && (
          <div style={styles.result}>
            <p style={styles.resultItem}>
              ✅ Check complete at <strong>{fmt(lastResult.checkedAt)}</strong>
            </p>
            <p style={styles.resultItem}>
              Total jobs on site: <strong>{lastResult.totalJobsOnSite}</strong>
            </p>
            <p style={styles.resultItem}>
              ASE jobs found: <strong>{lastResult.targetedFound}</strong>
            </p>
            <p style={styles.resultItem}>
              New alerts sent:{" "}
              <strong style={{ color: lastResult.newAlertsSent > 0 ? "#16a34a" : "#334155" }}>
                {lastResult.newAlertsSent}
              </strong>
            </p>

            {lastResult.newJobs?.length > 0 && (
              <div style={styles.jobList}>
                <p style={styles.jobListTitle}>Newly detected jobs:</p>
                {lastResult.newJobs.map((j) => (
                  <div key={j.id} style={styles.jobRow}>
                    <div>
                      <a href={j.url} target="_blank" rel="noreferrer" style={styles.link}>
                        {j.title}
                      </a>
                      <span style={styles.jobCity}> · {j.city}</span>
                    </div>
                    <span style={styles.jobDate}>{fmt(j.published)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

function Stat({ label, value }) {
  return (
    <div style={styles.stat}>
      <span style={styles.statValue}>{value}</span>
      <span style={styles.statLabel}>{label}</span>
    </div>
  );
}

const styles = {
  main: {
    minHeight: "100vh",
    background: "#f8fafc",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "48px 16px",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  card: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "36px",
    maxWidth: "560px",
    width: "100%",
    boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
  },
  title: {
    margin: "0 0 8px",
    fontSize: "22px",
    fontWeight: "700",
    color: "#0f172a",
  },
  sub: {
    margin: "0 0 24px",
    fontSize: "14px",
    color: "#475569",
    lineHeight: "1.6",
  },
  link: { color: "#2563eb", textDecoration: "none" },
  statsRow: {
    display: "flex",
    gap: "16px",
    marginBottom: "24px",
  },
  stat: {
    flex: 1,
    background: "#f1f5f9",
    borderRadius: "8px",
    padding: "14px 16px",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  statValue: { fontSize: "24px", fontWeight: "700", color: "#0f172a" },
  statLabel: { fontSize: "12px", color: "#64748b" },
  btn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "12px 24px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    width: "100%",
    transition: "background 0.15s",
  },
  error: {
    marginTop: "12px",
    fontSize: "14px",
    color: "#dc2626",
    background: "#fef2f2",
    border: "1px solid #fecaca",
    borderRadius: "6px",
    padding: "10px 14px",
  },
  result: {
    marginTop: "20px",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    padding: "16px",
  },
  resultItem: { margin: "4px 0", fontSize: "14px", color: "#334155" },
  jobList: { marginTop: "14px" },
  jobListTitle: { fontSize: "13px", fontWeight: "600", color: "#64748b", marginBottom: "8px" },
  jobRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 0",
    borderTop: "1px solid #e2e8f0",
    fontSize: "14px",
    color: "#334155",
  },
  jobCity: { color: "#64748b" },
  jobDate: { fontSize: "12px", color: "#94a3b8", whiteSpace: "nowrap", marginLeft: "12px" },
};
