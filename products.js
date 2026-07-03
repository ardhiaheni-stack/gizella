const { getStore } = require("@netlify/blobs");

// Simple shared secret so only the admin panel can write. Keep this in
// sync with ADMIN_TOKEN in index.html — it matches the inez/1234 login.
const ADMIN_TOKEN = "inez:1234";

exports.handler = async (event) => {
  const headers = { "Content-Type": "application/json" };
  const store = getStore("gizella");

  try {
    if (event.httpMethod === "GET") {
      const data = await store.get("products", { type: "json" });
      return { statusCode: 200, headers, body: JSON.stringify(data || null) };
    }

    if (event.httpMethod === "POST") {
      if (event.headers["x-admin-token"] !== ADMIN_TOKEN) {
        return { statusCode: 401, headers, body: JSON.stringify({ error: "unauthorized" }) };
      }
      let payload;
      try {
        payload = JSON.parse(event.body || "null");
      } catch (e) {
        return { statusCode: 400, headers, body: JSON.stringify({ error: "invalid json" }) };
      }
      if (!Array.isArray(payload)) {
        return { statusCode: 400, headers, body: JSON.stringify({ error: "expected an array" }) };
      }
      await store.setJSON("products", payload);
      return { statusCode: 200, headers, body: JSON.stringify({ ok: true }) };
    }

    return { statusCode: 405, headers, body: JSON.stringify({ error: "method not allowed" }) };
  } catch (e) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: e.message }) };
  }
};
