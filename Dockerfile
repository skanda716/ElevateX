# Multi-stage Dockerfile for Full-Stack Cloud Deployment (Render / Google Cloud Run / AWS / Azure)
FROM node:20-alpine AS frontend-builder
WORKDIR /web
COPY package*.json ./
RUN npm ci
COPY index.html tsconfig.json vite.config.ts tailwind.config.js postcss.config.js ./
COPY src/ ./src/
RUN npm run build

FROM python:3.12-slim
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app/ ./app/
COPY scripts/ ./scripts/
COPY data/ ./data/
COPY --from=frontend-builder /web/dist ./dist

ENV PORT=8000
EXPOSE 8000
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
