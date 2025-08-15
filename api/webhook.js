export default async function handler(req, res) {
  if (req.method === "POST") {
    console.log("Alchemy webhook data:", req.body);
    const txHash = req.body?.event?.transaction?.hash;
    if (txHash) {
      console.log("New transaction hash:", txHash);
    }
    return res.status(200).json({ status: "ok" });
  }
  res.status(405).json({ error: "Method not allowed" });
}
