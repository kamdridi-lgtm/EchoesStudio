const DEFAULT_ENGINE_API_URL = "http://127.0.0.1:8080";

function engineApiUrl() {
  return (process.env.ENGINE_API_URL || DEFAULT_ENGINE_API_URL).replace(/\/+$/, "");
}

export async function POST(request) {
  const payload = await request.text();
  const response = await fetch(`${engineApiUrl()}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": request.headers.get("content-type") || "application/json"
    },
    body: payload,
    cache: "no-store"
  });

  const contentType = response.headers.get("content-type") || "application/json";
  const body = await response.text();

  return new Response(body, {
    status: response.status,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "no-store"
    }
  });
}
