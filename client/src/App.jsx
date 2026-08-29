import ThreadList from "./components/ThreadList";

console.log("VITE_API_URL:", import.meta.env.VITE_API_URL);

export default function App() {
  return (
    <div className="wrap">
      <h1>Threadbase</h1>
      <p className="muted">
        API base URL: <code>{String(import.meta.env.VITE_API_URL)}</code>
      </p>

      <ThreadList />
    </div>
  );
}
