export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Always retrieve the offline homepage.
    const offlinePage = await env.ASSETS.fetch(
      new Request(new URL("/", request.url))
    );

    return new Response(
      request.method === "HEAD" ? null : offlinePage.body,
      {
        status: url.pathname === "/" ? 200 : 404,
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
          "Cache-Control": "no-store",
          "X-BeautyBookend-Mode": "offline"
        }
      }
    );
  }
};
