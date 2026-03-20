const DEFAULT_ENGINE_API_URL = "http://127.0.0.1:8080";

function engineApiUrl() {
  return (process.env.ENGINE_API_URL || DEFAULT_ENGINE_API_URL).replace(/\/+$/, "");
}

export async function GET(_request, { params }) {
  const response = await fetch(`${engineApiUrl()}/video/${params.jobId}`, {
    method: "GET",
    cache: "no-store"
  });

  const headers = new Headers();
  const contentType = response.headers.get("content-type");
  const contentLength = response.headers.get("content-length");
  const disposition = response.headers.get("content-disposition");

  if (contentType) {
    headers.set("Content-Type", contentType);
  }
  if (contentLength) {
    headers.set("Content-Length", contentLength);
  }
  if (disposition) {
    headers.set("Content-Disposition", disposition);
  }
  headers.set("Cache-Control", "no-store");

  return new Response(response.body, {
    status: response.status,
    headers
  });
}
