// app/page.tsx
import WeatherSearch from '@/app/components/weatherSearch'

export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Weather Dashboard</h1>
      <WeatherSearch />
    </main>
  );
}