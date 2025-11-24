import React from "react";

interface Props {
    query: string;
    setQuery: (q: string) => void;
}

const SearchInput: React.FC<Props> = ({ query, setQuery }) => (
    <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search the song by typing name..."
        className="w-full px-4 py-3 rounded-xl bg-white/20 text-white border border-white/30 focus:ring outline-none"
    />
);

export default SearchInput;
