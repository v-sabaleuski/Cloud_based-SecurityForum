#!/bin/sh
set -e
python manage.py migrate --noinput
python manage.py seed_db
python manage.py collectstatic --noinput
exec gunicorn SecureForum.wsgi:application --bind 0.0.0.0:8000

