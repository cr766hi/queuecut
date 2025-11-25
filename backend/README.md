# QueueCut Backend

This is a simple Express + MongoDB backend for the QueueCut barbershop queue system.

Quick start

1. Copy `.env.example` to `.env` and fill values (PORT, MONGO_URI, JWT_SECRET).
2. cd `backend` and run `npm install`.
3. Run `npm run dev` (requires `nodemon`) or `npm start`.

API endpoints (base `/api`):

- `POST /api/auth/register` - register customer (body: name, email, password)
- `POST /api/auth/login` - login (body: email, password)

- `POST /api/queue/take` - take a queue number (auth: customer)
- `GET  /api/queue` - list queues (auth)
- `PUT  /api/queue/:id` - update status (auth: admin)
- `DELETE /api/queue/:id` - delete entry (auth: admin)

- `POST /api/upload/image` - upload an image (auth, multipart form-data field `image`)

Uploaded files are served from `/uploads`.
