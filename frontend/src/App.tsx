import { useState } from "react";
import axios from "axios";
import { Download, Music, Search } from "lucide-react";
import type { MusicBrainzResult } from "./types";
import SearchInput from "./components/SearchInput";
import SongCard from "./components/SongCard";

const Home = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<MusicBrainzResult[]>([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoadingSearch(true);
    try {
      const res = await axios.get("https://musicbrainz.org/ws/2/recording", {
        params: { query, fmt: "json", limit: 10 },
      });
      const recordings = res.data.recordings || [];

      const mappedResults: MusicBrainzResult[] = await Promise.all(
        recordings.map(async (rec: any) => {
          let cover;
          const releaseId = rec.releases?.[0]?.id;
          if (releaseId) {
            try {
              await axios.get(`https://coverartarchive.org/release/${releaseId}/front-250`);
              cover = `https://coverartarchive.org/release/${releaseId}/front-250`;
            } catch {
              cover = null;
            }
          }
          return {
            id: rec.id,
            title: rec.title,
            artist: rec["artist-credit"]?.map((a: any) => a.name).join(", ") || "Unknown",
            release: rec.releases?.[0]?.title || "Unknown",
            date: rec.releases?.[0]?.date || "",
            cover,
          };
        })
      );

      setResults(mappedResults);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSearch(false);
    }
  };

  const handleDownload = async (song: MusicBrainzResult) => {
    if (!song.title.trim()) return alert("Song name cannot be empty!");
    try {
      await axios.get(`${API_BASE_URL}/api/download-song`, { params: { name: song.title } });
      alert(`Download started for "${song.title}"`);
    } catch (err) {
      console.error(err);
      alert("Failed to download song");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-indigo-900 via-purple-900 to-blue-800 p-4 sm:p-6 flex flex-col items-center">
      <header className="text-center mb-10 relative">
        <div className="absolute -top-16 w-48 h-48 sm:w-72 sm:h-72 rounded-full bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 opacity-20 filter blur-3xl animate-pulse-slow"></div>
        <Music size={60} className="mx-auto mb-4 sm:mb-4 text-white drop-shadow-xl animate-pulse-slow" />
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-pink-400 via-purple-400 to-indigo-400 drop-shadow-lg">
          Song Downloader
        </h1>
        <p className="text-gray-300 mt-2 text-sm sm:text-lg md:text-xl">
          Search songs & download High quality MP3 instantly
        </p>
      </header>

      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-4 sm:p-6 md:p-10 border border-white/20 flex flex-col gap-4 sm:gap-6">
        {/* Search input + buttons */}
        <div className="flex flex-col sm:flex-row gap-2">
          <SearchInput query={query} setQuery={setQuery} />
          <button
            onClick={handleSearch}
            disabled={!query.trim()}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white font-medium ${!query.trim() ? "bg-gray-500 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"}`}
          >
            <Search size={16} /> Search
          </button>
          <button
            onClick={() => handleDownload({ id: "direct", title: query, artist: "", release: "", date: "" })}
            disabled={!query.trim()}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white font-medium ${!query.trim() ? "bg-gray-500 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"}`}
          >
            <Download size={16} /> Download
          </button>
        </div>

        {loadingSearch && <p className="text-white animate-pulse">Searching...</p>}

        {results.length > 0 && (
          <div className="mt-3 flex flex-col gap-2">
            {results.map((song) => (
              <SongCard key={song.id} song={song} onDownload={handleDownload} />
            ))}
          </div>
        )}
      </div>

      <footer className="mt-10 text-center text-gray-400 text-sm">
        Made with ❤️ React + TypeScript + Express
      </footer>
    </div>
  );
};

export default Home;
