import { json } from "@remix-run/node";

export async function loader() {
  return json({
    status: "ok",
    service: "servercompass-remix-demo",
    timestamp: new Date().toISOString(),
  });
}
