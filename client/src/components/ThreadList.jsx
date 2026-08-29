import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getThreads } from "../services/threads.service";
import { useDebounce } from "../hooks/useDebounce";
import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";

export default function ThreadList() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  const debouncedSearch = useDebounce(search, 300);

  const { data: threads = [], isLoading, isError, error } = useQuery({
    queryKey: ["threads", { search: debouncedSearch, sort }],
    queryFn: ({ queryKey }) => getThreads(queryKey[1]),
    placeholderData: keepPreviousData,
  });

  return (
    <div className="thread-list-wrapper">
      <div className="filter-controls" style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
        <SearchBar value={search} onChange={setSearch} />
        <SortDropdown value={sort} onChange={setSort} />
      </div>

      {isLoading ? (
        <div className="loading">Loading threads...</div>
      ) : isError ? (
        <div className="err">Error: {error?.message || "Failed to load threads"}</div>
      ) : (
        <div className="threads-list">
          {threads.length === 0 ? (
            <p className="muted">No threads found.</p>
          ) : (
            threads.map((thread) => (
              <div className="card" key={thread.id}>
                <h3>{thread.title}</h3>
                <p>{thread.body}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
