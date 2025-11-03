# ---------- BACKEND (Django + Gunicorn) ----------
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY SecureForum .

RUN chmod +x ./entrypoint.sh

# Run migrations + start app
CMD ["./entrypoint.sh"] 
EXPOSE 8000

