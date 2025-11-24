import axios from "axios";

interface DownloadResponse {
  fileUrls: string[];
  processedSongs: number;
  totalSongs: number;
}
const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;
export const downloadSongs = async (songs: string): Promise<DownloadResponse> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/download-song`, {
      params: { name: songs }, // 🎉 Pass song name here
    });

    if (!response.data.ok) {
      const error = await response.data.json();
      throw new Error(error.error || 'Failed to download songs');
    }

    return await response.data.json();
  } catch (error) {
    console.error('Error downloading songs:', error);
    throw error;
  }
};


export const downloadFiles = async (urls: string[]) => {
  for (const url of urls) {
    const link = document.createElement('a');
    link.href = url;
    link.download = '';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    await new Promise((r) => setTimeout(r, 300));
  }
};