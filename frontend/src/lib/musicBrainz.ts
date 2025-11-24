import axios from "axios";
import type { MusicBrainzResult } from "../types";



interface RawArtistCredit {
    name: string;
}

interface RawRelease {
    title?: string;
    date?: string;
}

interface RawRecording {
    id: string;
    title: string;
    "artist-credit"?: RawArtistCredit[];
    releases?: RawRelease[];
}

export const searchMusicBrainz = async (query: string): Promise<MusicBrainzResult[]> => {
    try {
        const res = await axios.get("https://musicbrainz.org/ws/2/recording", {
            params: {
                query,
                fmt: "json",
                limit: 10,
            },
        });

        const recordings = (res.data.recordings || []) as RawRecording[];
        return recordings.map((rec: RawRecording) => ({
            id: rec.id,
            title: rec.title,
            artist: rec["artist-credit"]?.map((a) => a.name).join(", ") || "Unknown",
            release: rec.releases?.[0]?.title || "Unknown",
            date: rec.releases?.[0]?.date || "",
        }));
    } catch (error) {
        console.error("MusicBrainz search error:", error);
        return [];
    }
};
