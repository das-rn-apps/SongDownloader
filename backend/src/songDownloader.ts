import fs from "fs";
import path from "path";
import os from "os";
import ffmpeg from "fluent-ffmpeg";
import ffmpegStatic from "ffmpeg-static";
import ytSearch, { SearchResult } from "yt-search";
import youtubedl from "youtube-dl-exec";

ffmpeg.setFfmpegPath(ffmpegStatic as string);

// System Downloads folder path
const OUTPUT_DIR = path.join(os.homedir(), "Downloads", "Songs");

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

async function getYoutubeURL(songName: string): Promise<string | null> {
    const result: SearchResult = await ytSearch(songName + " official audio");
    return result.videos[0]?.url ?? null;
}

export async function downloadSong(songName: string): Promise<void> {
    const safe = songName.replace(/[^\w\s]/gi, "_");
    const finalFile = path.join(OUTPUT_DIR, `${safe}.mp3`);

    if (fs.existsSync(finalFile)) {
        // console.log(`⏩ Already exists: ${songName}`);
        return;
    }

    const url = await getYoutubeURL(songName);
    if (!url) {
        // console.log("❌ No YouTube result for: " + songName);
        return;
    }

    const tempFile = path.join(OUTPUT_DIR, `${safe}.webm`);
    // console.log(`⬇ Downloading: ${songName}`);

    await youtubedl(url, {
        output: tempFile,
        format: "bestaudio",
        ffmpegLocation: ffmpegStatic as string,
        noWarnings: true,
        noCheckCertificates: true,
    });

    // console.log(`🎧 Converting to MP3 (320kbps): ${songName}`);

    return new Promise((resolve, reject) => {
        ffmpeg(tempFile)
            .audioBitrate(320)
            .toFormat("mp3")
            .save(finalFile)
            .on("end", () => {
                fs.unlinkSync(tempFile);
                // console.log(`✔ Finished: ${songName}`);
                resolve();
            })
            .on("error", (err) => {
                console.log("❌ Error converting", err);
                reject(err);
            });
    });
}
