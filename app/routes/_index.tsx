import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

export const meta: MetaFunction = () => [
  { title: "Server Compass - Remix Demo" },
  { name: "description", content: "A production-ready Remix application deployed with Server Compass." },
];

export async function loader({ request: _ }: LoaderFunctionArgs) {
  const envVars = [
    { key: "APP_NAME",       value: process.env.APP_NAME       ?? "Not set" },
    { key: "API_URL",        value: process.env.API_URL        ?? "Not set" },
    { key: "ENVIRONMENT",    value: process.env.ENVIRONMENT    ?? "Not set" },
    { key: "VERSION",        value: process.env.VERSION        ?? "Not set" },
    { key: "DATABASE_URL",   value: process.env.DATABASE_URL   ?? "Not set" },
    { key: "API_SECRET_KEY", value: process.env.API_SECRET_KEY ?? "Not set" },
  ];
  return json({ envVars });
}

export default function Index() {
  const { envVars } = useLoaderData<typeof loader>();

  return (
    <div style={{
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      background: "#000000",
      minHeight: "100vh",
      margin: 0,
      padding: "48px 24px",
      color: "#FAFAFA",
      boxSizing: "border-box",
    }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>

        {/* Eyebrow */}
        <p style={{
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#00D4FF",
          marginBottom: 12,
        }}>
          Remix Demo
        </p>

        {/* Heading */}
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 42px)",
          fontWeight: 700,
          margin: "0 0 12px",
          lineHeight: 1.15,
        }}>
          Server Compass
        </h1>

        <p style={{ color: "#A3A3A3", margin: "0 0 40px", fontSize: 16 }}>
          Served by Remix + React Router
        </p>

        {/* Status badge */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "#0A0A0A",
          border: "1px solid #22C55E",
          borderRadius: 9999,
          padding: "6px 16px",
          marginBottom: 40,
          fontSize: 13,
          color: "#22C55E",
          fontWeight: 600,
        }}>
          <span style={{
            width: 8, height: 8,
            borderRadius: "50%",
            background: "#22C55E",
            display: "inline-block",
          }} />
          Application Running
        </div>

        {/* Env vars card */}
        <div style={{
          background: "#0A0A0A",
          border: "1px solid #262626",
          borderRadius: 12,
          padding: 32,
          marginBottom: 40,
        }}>
          <h2 style={{
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#A3A3A3",
            margin: "0 0 20px",
          }}>
            Environment Variables
          </h2>

          <div style={{ display: "grid", gap: 12 }}>
            {envVars.map(({ key, value }) => (
              <div key={key} style={{
                display: "grid",
                gridTemplateColumns: "180px 1fr",
                gap: 16,
                padding: "12px 16px",
                background: "#111111",
                borderRadius: 8,
                border: "1px solid #1A1A1A",
              }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontSize: 12,
                  color: "#00D4FF",
                  fontWeight: 600,
                  wordBreak: "break-all",
                }}>
                  {key}
                </span>
                <span style={{
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontSize: 12,
                  color: value === "Not set" ? "#EF4444" : "#FAFAFA",
                  wordBreak: "break-all",
                }}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* API links */}
        <div style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 48,
        }}>
          {[
            { href: "/api/health", label: "Health Check" },
            { href: "/api/env",    label: "JSON Env Vars" },
          ].map(({ href, label }) => (
            <a key={href} href={href} style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "10px 20px",
              background: "#0A0A0A",
              border: "1px solid #262626",
              borderRadius: 8,
              color: "#FAFAFA",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 500,
              transition: "border-color 0.15s",
            }}>
              {label}
            </a>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          borderTop: "1px solid #262626",
          paddingTop: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}>
          <span style={{ fontSize: 13, color: "#525252" }}>
            Deployed with{" "}
            <a
              href="https://servercompass.app/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#00D4FF", textDecoration: "none", fontWeight: 600 }}
            >
              Server Compass
            </a>
          </span>
          <span style={{ fontSize: 12, color: "#404040", fontFamily: "monospace" }}>
            Remix v2 + React Router v7
          </span>
        </div>
      </div>
    </div>
  );
}
