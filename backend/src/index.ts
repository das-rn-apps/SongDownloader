import express from "express";
import cors from "cors";
import { downloadSongsController } from "./songDownloadController";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/download-song", downloadSongsController);

const PORT = 1000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
