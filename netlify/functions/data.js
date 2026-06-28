import { getStore } from "@netlify/blobs";

// Single key holding the whole data bundle (all seasons).
const KEY = "golf-pool-data";

export default async (req) => {
  const store = getStore("golf-pool");

  try {
    if (req.method === "GET") {
      const data = await store.get(KEY, { type: "json" });
      // data is null on first ever load — the app seeds itself in that case
      return Response.json({ ok: true, data: data ?? null });
    }

    if (req.method === "POST") {
      const body = await req.json();
      await store.setJSON(KEY, body);
      return Response.json({ ok: true });
    }

    return new Response("Method not allowed", { status: 405 });
  } catch (err) {
    return Response.json({ ok: false, error: String(err) }, { status: 500 });
  }
};
