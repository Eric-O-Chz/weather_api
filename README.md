## Weather Dashboard

A small Next.js app that lets you search for the current weather for any city using OpenWeatherMap. The app provides a simple client-side search component that calls a server-side API route which proxies requests to OpenWeatherMap (so your API key stays on the server).

---

## Features

- Search weather by city name
- Server-side API route to call OpenWeatherMap and return JSON
- Minimal UI built with Next.js (app router) and a client component for search

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS (present in devDependencies)

## Quick start

Prerequisites

- Node.js (recommended v18+)
- An OpenWeatherMap API key (sign up at https://openweathermap.org/)

Installation

1. Clone the repo or download the project files.
2. From the project root (`weather-dashboard/`) install dependencies:

```powershell
npm install
```

Run the app in development mode

```powershell
npm run dev
```

Open http://localhost:3000 in your browser. The homepage contains the search box.

Build for production

```powershell
npm run build
npm run start
```

Lint

```powershell
npm run lint
```

## Environment variables

This project requires an OpenWeatherMap API key for the server API route.

Create a `.env.local` file in the project root and add:

```
OPENWEATHER_API_KEY=your_openweather_api_key_here
```

Replace `your_openweather_api_key_here` with the key you obtained from OpenWeatherMap.

The server route uses `process.env.OPENWEATHER_API_KEY` to construct the request to the OpenWeatherMap API.

## API

There is one server-side route that the frontend calls:

- `GET /api/weather?city=<city name>`

Example (browser):

```
GET /api/weather?city=London
```

Response: JSON returned from OpenWeatherMap. On error the route returns a JSON error message and an appropriate HTTP status.

## Important files

- `app/page.tsx` — main page that renders the `WeatherSearch` component.
- `app/components/weatherSearch.tsx` — client-side search UI and fetch logic; calls `/api/weather`.
- `app/api/weather/route.ts` — server-side API route that calls OpenWeatherMap.
- `app/layout.tsx` — root layout and global styles/fonts.

## File structure (simplified)

```
weather-dashboard/
├─ app/
│  ├─ api/
│  │  └─ weather/route.ts
│  ├─ components/
│  │  └─ weatherSearch.tsx
│  ├─ page.tsx
│  └─ layout.tsx
├─ public/
├─ package.json
└─ README.md
```

## How it works (brief)

1. The user types a city and submits the form in `WeatherSearch`.
2. The component requests `/api/weather?city=...`.
3. The server route in `app/api/weather/route.ts` reads `OPENWEATHER_API_KEY` from environment variables, calls OpenWeatherMap, and returns the JSON response (or an error message).
4. The client receives the JSON and displays temperature, humidity and condition.

## Deployment

This app works well deployed to Vercel (recommended) or any host that supports Next.js. When deploying, set the `OPENWEATHER_API_KEY` environment variable in your hosting provider's dashboard.

## Contributing

Feel free to open issues or PRs.

Suggested small improvements:

- Add better error handling and user feedback for network failures
- Add unit/integration tests for the API route and component
- Improve styling with Tailwind and add responsive layout

## License

Add your license here. (No license specified in the repo currently.)

---

If you'd like, I can also:

- Add a `.env.local.example` file
- Improve the README with screenshots and API response examples
- Add basic tests for the API route

Tell me which extras you'd like and I'll add them.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
