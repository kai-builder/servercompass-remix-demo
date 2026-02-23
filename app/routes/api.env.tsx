import { json } from "@remix-run/node";

export async function loader() {
  const keys = ["APP_NAME", "API_URL", "ENVIRONMENT", "VERSION", "DATABASE_URL", "API_SECRET_KEY"];
  const envs = keys.map((key) => ({
    key,
    value: process.env[key] ?? "Not set",
  }));
  return json({ envs });
}
