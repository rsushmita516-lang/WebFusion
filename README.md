# E-Waste Drop-off Locator (MERN)

Interactive directory to help users find nearby e-waste disposal centers for items like batteries, phones, laptops, and chargers.

## MVP Features
- Search and filter by waste type
- Search by city/address text
- Visual list of disposal centers
- Mock map with plotted markers
- Get Directions button for each center

## Tech Stack
- Frontend: React + CSS (Vite)
- Backend: Node.js + Express
- Database: MongoDB + Mongoose

## Project Structure
- `client/` React frontend
- `server/` Express API + MongoDB models

## Prerequisites
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

## 1. Backend Setup
1. Go to server folder:
   - `cd server`
2. Create environment file:
   - Copy `.env.example` to `.env`
3. Set MongoDB URI in `.env`:
   - `MONGODB_URI=mongodb://127.0.0.1:27017/ewaste_locator`
4. Start backend:
   - `npm run dev`

Backend runs on `http://localhost:5000` by default.

### Backend API
- `GET /api/health` health check
- `GET /api/dropoff-points` get all points
  - Optional query params:
    - `wasteType=battery`
    - `search=bengaluru`
- `POST /api/dropoff-points/seed` reset and seed sample data

Note: On first startup, backend auto-seeds data if collection is empty.

## 2. Frontend Setup
1. Open another terminal and go to client folder:
   - `cd client`
2. Create frontend env file:
   - Copy `.env.example` to `.env`
3. Start frontend:
   - `npm run dev`

Frontend runs on `http://localhost:5173` by default.

## 3. How It Works
- Frontend calls backend API and sends `wasteType` and `search` as query params.
- Backend filters MongoDB documents and returns matching drop-off points.
- UI renders cards and markers on a mock map.
- Get Directions opens Google Maps route using location coordinates.

## Quick Demo Flow
1. Select `battery` from waste type.
2. Enter `Bengaluru` in search.
3. Click any `Get Directions` button.

## Future Improvements
- User geolocation and nearest-center sorting
- Admin panel for adding/updating locations
- Pagination and advanced filters
- Authentication for admin operations
- Deploy backend and frontend to cloud
