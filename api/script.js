const SCRIPT = String.raw`getgenv().SCRIPT_KEY = "KEYLESS"
loadstring(game:HttpGet("https://api.jnkie.com/api/v1/luascripts/public/a58175261e5f9ed813dd2e2b544b820aec64ac6eac8544c3bc83dff17f0015f5/download"))()`;

module.exports = (req, res) => {
  const accept = req.headers["accept"] || "";
  const dest = req.headers["sec-fetch-dest"] || "";
  const esNavegador = dest === "document" || accept.includes("text/html");

  res.setHeader("Cache-Control", "no-store");

  if (esNavegador) {
    res.setHeader("Location", "/");
    return res.status(302).end();
  }

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.status(200).send(SCRIPT);
};
