from django.db import models

from common.models import TimeStampedModel


class TaskStatus(models.TextChoices):
    TODO = "todo", "Todo"
    IN_PROGRESS = "in-progress", "In Progress"
    DONE = "done", "Done"


class Task(TimeStampedModel):
    project = models.ForeignKey("projects.Project", related_name="tasks", on_delete=models.CASCADE)
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=TaskStatus.choices, default=TaskStatus.TODO)
    due_date = models.DateField(null=True, blank=True)

    class Meta:
        ordering = ["due_date", "-created_at"]
        indexes = [
            models.Index(fields=["project", "status"]),
            models.Index(fields=["due_date"]),
        ]

    def __str__(self):
        return self.title
