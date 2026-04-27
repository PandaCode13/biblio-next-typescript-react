import app from "./app";

const PORT: number = parseInt(process.env.Backend_port || "5000", 10);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});