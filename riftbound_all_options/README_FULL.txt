This archive contains:
- rlt-frontend/  (React + Tailwind)
- rlt-backend/   (Express backend with file DB & Twilio placeholders)
- docker-compose.yml and Dockerfiles
- .github/workflows/ci.yml (basic CI)
- rlt-backend/seed.sh to seed demo data (calls /api/seed)
- rlt-mobile/ Expo mobile skeleton

How to run locally:
1) Start backend:
   cd rlt-backend
   npm install
   npm run dev
2) Seed demo data:
   bash seed.sh
3) Start frontend:
   cd ../rlt-frontend
   npm install
   npm run dev

Docker:
  docker-compose up --build

Notes:
- The code is a working prototype scaffold. Some UI pieces are placeholders and should be completed.
- Twilio SMS: set env vars in rlt-backend/.env to enable real SMS sending.

