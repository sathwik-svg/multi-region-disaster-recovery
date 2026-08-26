export default {
  async fetch(request, env) {

    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        service: "multi-region-disaster-recovery",
        cloudflare: "worker",
        status: "healthy"
      });
    }

    if (url.pathname === "/api/region-a/health") {
      return Response.json({
        region: "region-a",
        status: "healthy"
      });
    }

    if (url.pathname === "/api/region-b/health") {
      return Response.json({
        region: "region-b",
        status: "healthy"
      });
    }

    return new Response(
      "Multi-Region Disaster Recovery Platform\nCloudflare Worker",
      {
        headers: {
          "content-type": "text/plain"
        }
      }
    );
  }
};
