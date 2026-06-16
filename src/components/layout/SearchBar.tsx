"use client";
import { Search } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full max-w-ul item-center rounded-full border border-gray-300 px-4 py-2"
      style={{ maxWidth: "550px" }}
    >
      <button type="submit">
        <Search size={18} className="text-gray-500" />
      </button>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for anything"
        className="ml-3 w-full outline-none"
      />
    </form>
  );
}
