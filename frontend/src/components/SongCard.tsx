import React from "react";
import { Music, Download } from "lucide-react";
import type { MusicBrainzResult } from "../types";

interface Props {
    song: MusicBrainzResult;
    onDownload: (song: MusicBrainzResult) => void;
}

const SongCard: React.FC<Props> = ({ song, onDownload }) => {
    return (
        <div
            className="flex justify-between items-center p-3 rounded-lg hover:bg-white/20 transition-colors cursor-pointer shadow-inner bg-white/5"
            role="listitem"
            aria-label={`${song.title} by ${song.artist}`}
        >
            {/* Song Info */}
            <div className="flex items-center gap-3">
                {song.cover ? (
                    <img
                        src={song.cover}
                        alt={`Cover of ${song.title}`}
                        className="w-14 h-14 rounded-lg object-cover shadow-md"
                    />
                ) : (
                    <Music size={40} className="text-white/70" />
                )}
                <div className="flex flex-col">
                    <p className="text-white font-semibold text-md md:text-lg truncate">
                        {song.title}
                    </p>
                    <p className="text-gray-300 text-sm md:text-base truncate">
                        {song.artist} • {song.release} {song.date && `(${song.date})`}
                    </p>
                </div>
            </div>

            {/* Download Button */}
            <button
                onClick={() => onDownload(song)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium transition-all duration-200 bg-green-500 hover:bg-green-600"
                aria-label={`Download ${song.title}`}
            >
                <Download size={16} />
                <span className="truncate">Download</span>
            </button>
        </div>
    );
};

export default SongCard;
