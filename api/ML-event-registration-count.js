const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }
  try {
    const { count, error } = await supabase
      .from("ml_competition_registrations")
      .select("id", { count: "exact", head: true });

    if (error) throw error;
    return res.json({ count: count || 0 });
  } catch (e) {
    console.error("Count error:", e);
    return res.status(500).json({ error: "Failed to fetch count" });
  }
};
