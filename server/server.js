import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

let threads = [
  { id: 1, title: "Welcome to Threadbase", body: "This thread came from your Express API." },
  { id: 2, title: "Axios > fetch for app code", body: "Auto JSON, response.data, throws on errors." },
  { id: 3, title: "One base URL to rule them all", body: "Set it once in axios.create()." },
  { id: 4, title: "React Query parameters", body: "Passing search and sort params to Express backend." },
];
let nextId = 5;

app.get("/api/threads", (req, res) => {
  const { search, sort } = req.query;
  let result = [...threads];

  if (search) {
    const term = String(search).toLowerCase();
    result = result.filter(
      (t) => t.title.toLowerCase().includes(term) || t.body.toLowerCase().includes(term)
    );
  }

  if (sort === "newest") {
    result.sort((a, b) => b.id - a.id);
  } else if (sort === "oldest") {
    result.sort((a, b) => a.id - b.id);
  } else if (sort === "title") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }

  res.json(result);
});

app.post("/api/threads", (req, res) => {
  const { title, body } = req.body ?? {};
  if (!title || !body) {
    return res.status(400).json({ error: "title and body are required" });
  }
  const thread = { id: nextId++, title, body };
  threads = [thread, ...threads];
  res.status(201).json(thread);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`✅ Threadbase API running on http://localhost:${PORT}`);
});
