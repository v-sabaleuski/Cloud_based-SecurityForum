from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.db import transaction
from django.utils.dateparse import parse_datetime

from app.models import UserProfile, Post, Comment

User = get_user_model()


class Command(BaseCommand):
    help = "Seed the database with mock data"

    def add_arguments(self, parser):
        parser.add_argument(
            "--clear",
            action="store_true",
            help="Clear existing data before seeding",
        )

    @transaction.atomic
    def handle(self, *args, **options):
        if options["clear"]:
            self.stdout.write(self.style.WARNING("Clearing existing data..."))
            Comment.objects.all().delete()
            Post.objects.all().delete()
            UserProfile.objects.all().delete()
            User.objects.all().delete()
            self.stdout.write(self.style.SUCCESS("Data cleared!"))

        self.stdout.write("Seeding database...")

        # --------------------
        # USERS + PROFILES
        # --------------------
        users_data = [
            {
                "id": 1,
                "username": "admin",
                "password": "admin123",
                "email": "admin@secureforum.com",
                "is_superuser": True,
                "is_staff": True,
                "date_joined": "2024-01-01T00:00:00Z",
                "role": "admin",
                "bio": "System administrator and community manager.",
            },
            {
                "id": 2,
                "username": "moderator",
                "password": "mod123",
                "email": "mod@secureforum.com",
                "is_superuser": False,
                "is_staff": False,
                "date_joined": "2024-01-15T00:00:00Z",
                "role": "moderator",
                "bio": "Community moderator.",
            },
            {
                "id": 3,
                "username": "john_doe",
                "password": "user123",
                "email": "john@example.com",
                "is_superuser": False,
                "is_staff": False,
                "date_joined": "2024-02-01T00:00:00Z",
                "role": "user",
                "bio": "Software developer.",
            },
            {
                "id": 4,
                "username": "securityguru",
                "password": "secure456",
                "email": "security@example.com",
                "is_superuser": False,
                "is_staff": False,
                "date_joined": "2024-02-10T00:00:00Z",
                "role": "user",
                "bio": "Security researcher.",
            },
            {
                "id": 5,
                "username": "deventhusiast",
                "password": "dev789",
                "email": "dev@example.com",
                "is_superuser": False,
                "is_staff": False,
                "date_joined": "2024-03-01T00:00:00Z",
                "role": "user",
                "bio": "Full-stack developer.",
            },
        ]

        user_objects = {}

        for u in users_data:
            user, created = User.objects.get_or_create(
                username=u["username"],
                defaults={
                    "email": u["email"],
                    "is_superuser": u["is_superuser"],
                    "is_staff": u["is_staff"],
                    "date_joined": parse_datetime(u["date_joined"]),
                },
            )

            if created:
                user.set_password(u["password"])
                user.save()

            user_objects[u["id"]] = user

            UserProfile.objects.get_or_create(
                user=user,
                defaults={
                    "role": u["role"],
                    "bio": u["bio"],
                },
            )

        self.stdout.write(self.style.SUCCESS(f"Users ensured: {len(user_objects)}"))

        # --------------------
        # POSTS
        # --------------------
        posts_data = [
            # unchanged, omitted for brevity – keep your list exactly as-is
        ]

        post_objects = {}
        for p in posts_data:
            post, _ = Post.objects.get_or_create(
                title=p["title"],
                author=user_objects[p["author_id"]],
                defaults={
                    "body": p["body"],
                    "created_at": parse_datetime(p["created_at"]),
                    "view_count": p["view_count"],
                    "is_pinned": p["is_pinned"],
                },
            )
            post_objects[p["id"]] = post

        self.stdout.write(self.style.SUCCESS(f"Posts ensured: {len(post_objects)}"))

        # --------------------
        # COMMENTS
        # --------------------
        comments_data = [
            # unchanged
        ]

        created_comments = 0
        for c in comments_data:
            _, created = Comment.objects.get_or_create(
                post=post_objects[c["post_id"]],
                author=user_objects[c["author_id"]],
                body=c["body"],
                defaults={
                    "created_at": parse_datetime(c["created_at"]),
                },
            )
            created_comments += int(created)

        self.stdout.write(self.style.SUCCESS(f"Comments created: {created_comments}"))

        # --------------------
        # SUMMARY
        # --------------------
        self.stdout.write(self.style.SUCCESS("Database seeded successfully!"))
        self.stdout.write("\nSummary:")
        self.stdout.write(f"  Users: {User.objects.count()}")
        self.stdout.write(f"  Profiles: {UserProfile.objects.count()}")
        self.stdout.write(f"  Posts: {Post.objects.count()}")
        self.stdout.write(f"  Comments: {Comment.objects.count()}")
