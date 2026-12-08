# Road Transport Network Optimization

A beginner-friendly full-stack starter project for managing delivery locations and planning transport routes.

## Technology stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MySQL
- Maps: Google Maps JavaScript API (optional; the app has a no-key fallback)
- Optimization demo: nearest-neighbour heuristic using geographic distance

## What this starter does
1. Displays a small fleet/route-planning dashboard.
2. Lets you add and list delivery locations.
3. Sends route-planning requests to the Express API.
4. Produces an ordered stop sequence using a nearest-neighbour heuristic.
5. Shows the ordered route in the UI. If a Google Maps key is configured, the map can display a driving route.

> Important: the built-in optimizer uses straight-line (Haversine) distance to create a demonstration stop order. It is not a production vehicle-routing solver and does not account for live traffic, road restrictions, vehicle capacity, time windows, or multiple vehicles. Google Maps Directions can draw a road route, but its waypoint optimization is a separate feature.

## Requirements
- Node.js 18+
- MySQL 8+
- npm
- Optional: Google Maps Platform API key with Maps JavaScript API and Directions service enabled

## 1. Database setup
Create the database and tables:

```bash
mysql -u root -p < database/schema.sql
```

If you prefer, open `database/schema.sql` in MySQL Workbench and execute it.

## 2. Configure the backend
Open a terminal:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and set your MySQL username/password.

Install and start:

```bash
npm install
npm run dev
```

The API runs at http://localhost:5000.

Test it in a browser:
- http://localhost:5000/api/health
- http://localhost:5000/api/locations

## 3. Configure the frontend
Open a second terminal:

```bash
cd frontend
cp .env.example .env
```

Optional: add your Google Maps key to `VITE_GOOGLE_MAPS_API_KEY` in `frontend/.env`.

Install and start:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API |
| GET | `/api/locations` | List saved locations |
| POST | `/api/locations` | Add a location |
| DELETE | `/api/locations/:id` | Delete a location |
| POST | `/api/routes/optimize` | Get an ordered route |

Example route request:

```json
{
  "start": { "name": "Depot", "latitude": 19.076, "longitude": 72.8777 },
  "stops": [
    { "id": 1, "name": "Customer A", "latitude": 19.11, "longitude": 72.88 },
    { "id": 2, "name": "Customer B", "latitude": 19.05, "longitude": 72.9 }
  ]
}
```

## Suggested project extensions
- Add vehicle capacity and delivery demand.
- Add delivery time windows and priority.
- Compare optimized distance against the original stop order.
- Add multiple vehicles and assign stops to each vehicle.
- Store route plans and trip history in MySQL.
- Use a proper Vehicle Routing Problem (VRP) solver such as Google OR-Tools.
- Add authentication and role-based access for fleet managers.

## Troubleshooting
- `Access denied for user`: check MySQL username/password in `backend/.env`.
- `Unknown database`: execute `database/schema.sql`.
- `ECONNREFUSED`: ensure MySQL is running.
- Port 5000 already in use: change `PORT` in `backend/.env`.
- Google map is blank: verify the API key, enabled APIs, billing, and HTTP referrer restrictions. The dashboard still works without a key.
