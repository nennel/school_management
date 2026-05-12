from django.db import models

# Classes and Objects
class User(models.Model):
    firstname = models.CharField(max_length=100)
    lastname = models.CharField(max_length=100)
    gender = models.CharField(max_length=100)
    password = models.CharField(max_length=100)
    department = models.CharField(max_length=100)
    course = models.CharField(max_length=100, null=True, blank=True)
    role = models.CharField(max_length=100)
    idnumber = models.CharField(max_length=20, null=True, blank=True)

    # Encapsulation
    def set_password(self, raw_password):
        self.password = raw_password
        self.save()

    def check_password(self, raw_password):
        return self.password == raw_password

    def __str__(self):
        return f"{self.firstname} {self.lastname}"

class insubject(models.Model):
    section = models.CharField(max_length=100)
    course = models.CharField(max_length=100)

    def __str__(self):
        return self.course

class Subject(models.Model):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=100)
    section = models.ForeignKey(insubject, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return self.name

class Grade(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE, null=True) # Gidugang para ma-link sa subject
    assignment = models.FloatField(default=0)
    midterm = models.FloatField(default=0)
    final = models.FloatField(default=0)

    @property
    def total(self):
        # 20% Assignment, 40% Midterm, 40% Final
        return (self.assignment * 0.2) + (self.midterm * 0.4) + (self.final * 0.4)
    
class Attendance(models.Model):
    STATUS_CHOICES = [
        ('Present', 'Present'),
        ('Absent', 'Absent'),
        ('Late', 'Late'),
    ]
    student = models.ForeignKey(User, on_delete=models.CASCADE)
    classroom = models.ForeignKey(insubject, on_delete=models.CASCADE)
    date = models.DateField(auto_now_add=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='Present')

    class Meta:
        unique_together = ('student', 'classroom', 'date')