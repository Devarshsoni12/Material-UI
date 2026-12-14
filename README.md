# Weather App (React + Material UI)

A Weather App built with React 19, Vite, Material UI (MUI), and Tailwind CSS v4 that fetches live weather data for any searched city using the OpenWeatherMap API.

## Features

- **City Weather Search (`SearchBox.jsx`)**: Search for any city using a Material UI `TextField` and `Button`, fetching current weather metrics in metric units (°C) from OpenWeatherMap (`https://api.openweathermap.org/data/2.5/weather`).
- **Error Handling**: Displays `"No such place exists!"` if an invalid city name or failed lookup occurs.
- **Weather Display Card (`InfoBox.jsx`)**: Renders a Material UI `Card` showing:
  - City name
  - Current temperature (°C)
  - Humidity (%)
  - Minimum & maximum temperature (°C)
  - Weather description & "feels like" temperature (°C)
- **Default State (`WeatherApp.jsx`)**: Initializes with sample weather details for Delhi before searching a new city.

## Tech Stack

- **Frontend**: React (`^19.0.0`), React DOM (`^19.0.0`)
- **UI Components**: Material UI (`@mui/material` `^7.1.1`, `@mui/icons-material` `^7.1.1`), `@emotion/react`, `@emotion/styled`, `@fontsource/roboto`
- **Styling**: Tailwind CSS (`^4.1.8`) via `@tailwindcss/vite`
- **Build Tool & Linting**: Vite (`^6.3.1`), `@vitejs/plugin-react` (`^4.3.4`), ESLint (`^9.22.0`)

## Project Structure

```text
material-ui/
├── index.html             # HTML entry point
├── package.json           # Project metadata, scripts, and dependencies
├── package-lock.json
├── vite.config.js         # Vite + React + Tailwind CSS plugin config
├── eslint.config.js       # ESLint configuration
├── public/
│   └── vite.svg
└── src/
    ├── App.jsx            # Root wrapper rendering WeatherApp
    ├── App.css
    ├── index.css          # Tailwind CSS import and base styles
    ├── main.jsx           # React root mount
    ├── WeatherApp.jsx     # Manages weather state and coordinates SearchBox & InfoBox
    ├── SearchBox.jsx      # City search form and OpenWeatherMap API fetch
    ├── InfoBox.jsx        # Material UI card displaying weather metrics
    └── assets/
        └── react.svg
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (with `npm`)

### Installation

```bash
git clone https://github.com/Devarshsoni12/Material-UI.git
cd Material-UI
npm install
```

### Available Scripts

- **Start development server**:
  ```bash
  npm run dev
  ```
- **Build for production**:
  ```bash
  npm run build
  ```
- **Preview production build**:
  ```bash
  npm run preview
  ```
- **Run ESLint**:
  ```bash
  npm run lint
  ```
