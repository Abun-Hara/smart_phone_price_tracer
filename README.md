# Phone Price Tracker

A React TypeScript app that shows real-time phone prices with filtering by operating system (Android, iOS, HarmonyOS, KaiOS, Tizen, Other).

## Features

- **Real-time price updates** – Simulated WebSocket updates every 3–8 seconds
- **OS filtering** – Filter by Android, iOS, HarmonyOS, KaiOS, Tizen, or All
- **Font Awesome icons** – OS-specific icons (Android, Apple, generic mobile)
- **Price change indicators** – Color-coded arrows (red up, green down, gray unchanged)
- **Responsive layout** – Tailwind CSS, grid adapts from 1 to 4 columns
- **Mock data** – 22 phone models across all OS types

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Font Awesome (`@fortawesome/react-fontawesome`, free solid + brands)
- Context API for global phone state
- Custom hooks: `useWebSocketSimulation`, `useOsFilter`

## Project Structure

```
src/
  types/       phone.ts          – Phone, OS, price types
  data/        mockPhones.ts     – 22 mock phones
  context/     PhoneContext.tsx  – Provider + usePhones
  hooks/       useWebSocketSimulation.ts, useOsFilter.ts
  components/  OsIcon, OsFilter, PriceChange, PhoneCard, PhoneList
  App.tsx
  main.tsx
  index.css
```

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```
