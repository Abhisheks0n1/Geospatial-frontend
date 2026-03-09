# 3D Geospatial Interactive Platform – U.S. Cities Population Visualization

Small full-stack web app that displays a base map with 3D extruded bars (columns) showing 2024 population of U.S. cities, filtered by state and city. Built with Node.js + Apollo Server (GraphQL backend) and React + Deck.gl + MapLibre (frontend).

## Project Structure

```
.
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── download-data.js
│   ├── config/
│   ├── data/
│   └── src/
│       ├── schema/
│       ├── resolvers/
│       ├── services/
│       └── loaders/
├── frontend/ 
│   ├── package.json
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── styles.css
│   │   ├── components/
│   │   │   ├── Filters.js
│   │   │   └── Map.js
│   └── .env                  
└── README.md                
```

## Setup Instructions

### Prerequisites
- Node.js
- npm

### 1. Clone or create the repository
```bash
git clone <https://github.com/Abhisheks0n1/Geospatial> geospatial-platform
cd geospatial-platform
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Generate data (run once — fetches Census population & coordinates):
```bash
node download-data.js
```
→ This creates `data/states.json` and `data/cities.json`  

Start GraphQL server:
```bash
npm start
```
→ Server runs at http://localhost:4000/graphql

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

Create `.env` file in `frontend/`:
```env
REACT_APP_MAP_STYLE=https://tiles.openfreemap.org/styles/liberty
```

Start React app:
```bash
npm start
```
→ Opens at http://localhost:3000

## How to Run Locally (Full Flow)

1. In one terminal → backend:
   ```bash
   cd backend
   npm start
   ```

2. In second terminal → frontend:
   ```bash
   cd frontend
   npm start
   ```

3. Open browser: http://localhost:3000

4. Usage:
   - Select a state (e.g. California)
   - City dropdown populates
   - Select city → map flies to location + 3D population bars appear/animate
   - Zoom/pan freely — bars stay smooth

## Troubleshooting

- **cities.json empty / city dropdown shows 0**  
  → Re-run `node download-data.js` in backend folder. If still 0, manually add sample data to `data/cities.json` (see earlier instructions).

- **Map tiles fail to load (ERR_CONNECTION_RESET)**  
  → Change `REACT_APP_MAP_STYLE` in `.env` to:
  ```
  https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json
  ```
  → Restart frontend.

- **GraphQL error / no data**  
  → Ensure backend is running. Test in http://localhost:4000/graphql.

## Architecture Choices

- **Backend**: Node.js + Apollo Server (GraphQL) — simple, type-safe API, single endpoint. Data pre-processed into static JSON files (no database needed for this scale). Separate concerns: schema, resolvers, services, loaders.
- **Frontend**: React + Apollo Client + Deck.gl (v9+) + MapLibre GL JS (free Mapbox fork). Deck.gl handles high-performance 3D extruded columns with GPU acceleration. MapLibre + OpenFreeMap tiles → no API key or credit card required.
- **Data**: Static JSON from Census (population + coordinates). Pre-generated via script → fast queries, no runtime parsing.
- **Animations**: Deck.gl built-in transitions (height/opacity) + MapLibre `flyTo` for smooth camera movement.

## Performance Considerations

- Deck.gl uses WebGL/GPU for rendering thousands of 3D bars smoothly (even on mid-range laptops).
- Static JSON files + in-memory filtering → queries < 10 ms.
- Apollo Client caching → repeated state/city queries are instant.
- Limited to 4 states (~few thousand cities) → no need for pagination or spatial indexing yet.
- Map tiles from free CDN → low latency for low-zoom views.

## What I Would Improve With More Time

- Full 50-state Census data + yearly support (2020–2024) in schema/resolvers.
- Add TIGER/Line GeoJSON boundaries → zoom to state/city polygons (fitBounds).
- PostgreSQL + PostGIS backend → spatial queries (bbox filtering, distance).
- Tooltips on bars (show city name + population on hover).
- Searchable dropdowns (React-Select) + loading skeletons.
- Unit tests (Jest for resolvers, React Testing Library for UI).
- Dark/light theme toggle + accessibility (ARIA labels, keyboard nav).