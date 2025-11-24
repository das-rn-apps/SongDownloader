import { Request, Response } from "express";
import { downloadSong } from "./songDownloader";

export const downloadSongsController = async (req: Request, res: Response) => {
    try {
        const { name } = req.query; // or req.body if using POST

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Song name is required e.g. ?name=Kesariya",
            });
        }

        downloadSong(name as string);

        return res.status(200).json({
            success: true,
            message: `Downloading started for: ${name}`,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Download failed!",
            error: err,
        });
    }
};
