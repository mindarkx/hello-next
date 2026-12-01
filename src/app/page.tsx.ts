export default function HomePage() {
  const greeting = process.env.NEXT_PUBLIC_GREETING || "Hello World from Unraid";
  const environment = process.env.NODE_ENV || "production";

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "3rem", maxWidth: "42rem" }}>
      <h1>{greeting}</h1>
      <p>Next.js standalone container test running cleanly.</p>
      <p>
        <strong>Environment:</strong> {environment}
      </p>
    </main>
  );
}