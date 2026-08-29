import { useQuery } from "@tanstack/react-query";
import { getThreads } from "../services/threads.service";
import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";

export default function ThreadList() {
  const { data: threads = [], isLoading } = useQuery({
    queryKey: ["threads"],
    queryFn: getThreads,
  });

  return (
    <div className="thread-list-wrapper">
      <div className="filter-controls" style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
        <SearchBar value="" onChange={() => {}} />
        <SortDropdown value="newest" onChange={() => {}} />
      </div>

      {isLoading ? (
        <div className="loading">Loading threads...</div>
      ) : (
        <div className="threads-list">
          {threads.map((thread) => (
            <div className="card" key={thread.id}>
              <h3>{thread.title}</h3>
              <p>{thread.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
