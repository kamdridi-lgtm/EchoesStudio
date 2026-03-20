export async function POST() {
  return Response.json(
    {
      enabled: false,
      provider: "stripe",
      message: "Stripe integration is prepared but disabled for this deployment.",
      plans: {
        free: {
          price: 0,
          durationSeconds: 10,
          watermark: true
        },
        pro: {
          priceUsd: 5,
          billing: "per_render"
        }
      }
    },
    { status: 503 }
  );
}
