# 🎵 Music Downloader

A full-stack music downloader application that allows users to search, download, and convert YouTube videos to MP3 format, then package them into a ZIP file for easy download.

## 🚀 Features

- **Search & Download**: Search YouTube for songs and download them as MP3 files
- **Batch Processing**: Download multiple songs at once
- **Format Conversion**: Automatically converts downloaded audio to MP3 format
- **ZIP Packaging**: Creates a ZIP file containing all downloaded songs
- **Modern UI**: Clean, responsive interface with dark/light theme support
- **Real-time Progress**: Shows download progress with status updates

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js and TypeScript
- **yt-search** for YouTube searching
- **youtube-dl-exec** for downloading YouTube videos
- **fluent-ffmpeg** with **ffmpeg-static** for audio conversion
- **archiver** for ZIP file creation

## 📁 Project Structure

```
music-downloader/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── utils/
│   ├── downloads/
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── lib/
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or pnpm package manager

### Installation

1. **Clone the repository** (or extract the project files)

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   # or
   pnpm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   # or
   pnpm install
   ```

## 🏃‍♂️ Running the Application

### Development Mode

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   # or
   pnpm dev
   ```
   The backend server will start on http://localhost:5000

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   # or
   pnpm dev
   ```
   The frontend will start on http://localhost:3000

### Production Mode

1. **Build the Backend**
   ```bash
   cd backend
   npm run build
   npm start
   ```

2. **Build the Frontend**
   ```bash
   cd frontend
   npm run build
   npm run preview
   ```

## 🎯 How to Use

1. **Add Songs**: Enter song names in the input field and click "Add" or press Enter
2. **Manage List**: Remove songs from the list using the X button if needed
3. **Download**: Click "Download Songs as ZIP" to start the process
4. **Wait for Processing**: The app will:
   - Search YouTube for each song
   - Download the audio
   - Convert to MP3 format
   - Create a ZIP file
   - Automatically download the ZIP to your device

## 🔧 Configuration

### Backend Configuration

- **Port**: Default is 5000 (can be changed via `PORT` environment variable)
- **Downloads Directory**: `./backend/downloads/`
- **ZIP File**: Created as `songs.zip` in the backend root

### Frontend Configuration

- **API Proxy**: Frontend is configured to proxy `/api` requests to the backend
- **Theme**: Supports dark/light mode toggle

## 🎨 UI Features

- **Responsive Design**: Works on desktop and mobile devices
- **Dark/Light Theme**: Toggle between themes
- **Progress Indicators**: Real-time status updates during download
- **Clean Interface**: Modern card-based design with Tailwind CSS

## ⚠️ Important Notes

- **YouTube Terms of Service**: This tool is for educational purposes. Respect YouTube's terms of service and copyright laws
- **Download Speed**: Processing time depends on song length and your internet connection
- **Storage**: Downloaded files are temporarily stored on the server and should be cleaned up regularly

## 🔒 Security Considerations

- Files are stored temporarily on the server
- Consider implementing file cleanup mechanisms for production use
- Ensure proper validation and sanitization of user inputs

## 🐛 Troubleshooting

### Common Issues

1. **FFmpeg Issues**: Ensure `ffmpeg-static` is properly installed
2. **YouTube Download Failures**: Check if youtube-dl is working correctly
3. **CORS Issues**: The frontend is configured with proper proxy settings
4. **Port Conflicts**: Ensure ports 3000 and 5000 are available

### Debug Mode

Set `NODE_ENV=development` for more detailed logging

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 🙏 Acknowledgments

- Built with modern web technologies
- Uses reliable open-source libraries for media processing
- Inspired by the need for a simple, user-friendly music downloader