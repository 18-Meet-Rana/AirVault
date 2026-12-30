# AirVault API

Needs Node 18+ and MongoDB (local or Atlas).

    npm install
    copy .env.example .env   # then set JWT_SECRET (32+ characters)
    npm run dev

GET  /api/health
POST /api/auth/register  { name, email, password }
POST /api/auth/login     { email, password }
GET  /api/auth/me        Authorization: Bearer <token>
