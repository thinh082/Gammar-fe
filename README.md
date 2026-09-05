# Gammar FE

Frontend for Gammar Japanese Learning Platform — built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

## Environment

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | `https://localhost:7170` | Backend API URL |
| `AI_AUDIO_API_KEY` | none | Shared server-side key for local TTS/transcription gateway |
| `AI_CHAT_API_KEY` | `AI_AUDIO_API_KEY` | Optional override for local chat gateway key |
| `AI_CHAT_API_URL` | `http://127.0.0.1:20128/v1/chat/completions` | Upstream chat-completions endpoint used by `/api/ai/gemini` |
| `AI_CHAT_MODEL` | `oc/deepseek-v4-flash-free` | Chat model used by `/api/ai/gemini` |
| `TTS_API_KEY` | `AI_AUDIO_API_KEY` | Optional override for TTS route key |
| `TTS_API_URL` | `http://localhost:20128/v1/audio/speech` | Upstream TTS endpoint |
| `TTS_MODEL` | `edge-tts/vi-VN-HoaiMyNeural` | TTS model |
| `TRANSCRIPTION_API_KEY` | `AI_AUDIO_API_KEY` | Optional override for transcription route key |
| `TRANSCRIPTION_API_URL` | `http://localhost:20128/v1/audio/transcriptions` | Upstream transcription endpoint |
| `TRANSCRIPTION_MODEL` | `dg/nova-3` | Transcription model |
| `TRANSCRIPTION_LANGUAGE` | `ja` | Default transcription language |
| `CLOUDINARY_CLOUD_NAME` | none | Cloudinary cloud name used by `/api/uploads/profile-avatar` |
| `CLOUDINARY_API_KEY` | none | Cloudinary API key used server-side for avatar upload |
| `CLOUDINARY_API_SECRET` | none | Cloudinary API secret used server-side for avatar upload |
| `CLOUDINARY_PROFILE_FOLDER` | `gammar/profile-avatars` | Cloudinary folder for uploaded profile images |

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — serve production build
- `npm run lint` — lint check

## Project structure

```
src/
  app/                    # Next.js App Router pages (thin route composition only)
  features/               # Feature modules (auth, dashboard, lessons, practice, profile)
    */components/         # Feature-specific components
    */constants/          # Mock data & constants
    */hooks/              # Feature-specific hooks
  shared/
    components/
      layout/             # Shell, Sidebar
      ui/                 # TomSelectInput, LoadingSpinner
    types/
      api.ts              # Shared DTO types (AuthResponse, ProfileResponse, etc.)
    lib/
      env.ts              # Environment helpers
      storage.ts          # localStorage helpers
  services/
    api/
      client.ts           # request<T>() + API_BASE_URL
      auth.ts             # login, register
      users.ts            # getProfile, updateProfile
      profile-characters.ts  # getCharacters
  providers/
    AuthProvider.tsx       # Auth context provider
    useAuth.ts             # useAuth hook
  styles/
    globals.css
```

## Backend

Backend is at `../GammarBE` (ASP.NET Core 8 Web API). The API runs on `https://localhost:7170` by default.

## Notes

- Next.js 16 has breaking changes from earlier versions. Read `node_modules/next/dist/docs/` before using unfamiliar APIs.
- All pages are client components (`"use client"`) since they use browser APIs (localStorage, audio, etc.).
- AI keys are now read only on the Next.js server through `src/app/api/ai/*` route handlers. Do not expose them via `NEXT_PUBLIC_*`.
- `/api/ai/gemini` keeps its existing client-facing path, but now proxies to a local OpenAI-compatible chat endpoint by default.
