const DEFAULT_ENGINE_API_URL = "http://127.0.0.1:8080";

function engineApiUrl() {
  return (process.env.ENGINE_API_URL || DEFAULT_ENGINE_API_URL).replace(/\/+$/, "");
}

export async function GET(_request, { params }) {
  const response = await fetch(`${engineApiUrl()}/status/${params.jobId}`, {
    method: "GET",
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
