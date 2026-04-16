from django.db import models


class Department(models.TextChoices):
    COMPUTER_SCIENCE = 'computer_science', 'Computer Science'
    ELECTRONICS = 'electronics', 'Electronics'
    MECHANICAL = 'mechanical', 'Mechanical'
    BIOLOGY = 'biology', 'Biology'


class Student(models.Model):
    full_name = models.CharField(max_length=150)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=30)
    department = models.CharField(max_length=32, choices=Department.choices)
    password = models.CharField(max_length=128)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name
