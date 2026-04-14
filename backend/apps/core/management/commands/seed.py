from datetime import date, timedelta

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand

from apps.projects.models import Project
from apps.tasks.models import Task


class Command(BaseCommand):
    help = "Create demo users, projects, and tasks."

    def handle(self, *args, **options):
        User = get_user_model()
        user, created = User.objects.get_or_create(
            email="demo@example.com",
            defaults={"first_name": "Demo", "last_name": "User"},
        )
        if created:
            user.set_password("DemoPass123!")
            user.save(update_fields=["password"])

        project_specs = [
            ("Website Redesign", "Refresh the marketing website and dashboard.", "active"),
            ("Mobile Launch", "Prepare the first mobile release.", "active"),
            ("Legacy Migration", "Archive and complete the migration plan.", "completed"),
        ]

        for index, (title, description, status_value) in enumerate(project_specs, start=1):
            project, _ = Project.objects.get_or_create(
                owner=user,
                title=title,
                defaults={"description": description, "status": status_value},
            )
            for task_index in range(1, 4):
                Task.objects.get_or_create(
                    project=project,
                    title=f"{title} task {task_index}",
                    defaults={
                        "description": f"Seeded task {task_index} for {title}.",
                        "status": ["todo", "in-progress", "done"][(task_index + index) % 3],
                        "due_date": date.today() + timedelta(days=index + task_index),
                    },
                )

        self.stdout.write(self.style.SUCCESS("Seed data ready. Login with demo@example.com / DemoPass123!"))
