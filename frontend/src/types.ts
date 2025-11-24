export interface MusicBrainzResult {
    id: string;
    title: string;
    artist: string;
    release: string;
    date: string;
    cover?: string;
}

export interface ProgressData {
    percent: number;
    stage: string;
    songId?: string;
}
