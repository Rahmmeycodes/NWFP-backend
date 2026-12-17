Put the music track here, e.g. bed.mp3

Then open src/config.ts and set:

    export const AUDIO_TRACK: string | null = 'audio/bed.mp3';

and re-render. The fade-out, start offset and level are the three
settings directly below AUDIO_TRACK in that same file.
