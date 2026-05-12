from django.db import models

#Method Overriding, Attributes and Methods, Classes and Objects
class User(models.Model):
    firstname = models.CharField(max_length=100)
    lastname = models.CharField(max_length=100)
    gender = models.CharField(max_length=100)
    password = models.CharField(max_length=100)
    department = models.CharField(max_length=100)
    course = models.CharField(max_length=100, null=True, blank=True)
    role = models.CharField(max_length=100)
    idnumber = models.CharField(max_length=20, null=True, blank=True)

    #Encapsulation
    def set_password(self, raw_password):
        self.password = raw_password
        self.save()

    def check_password(self, raw_password):
        return self.password == raw_password
    
    def __str__(self):
        return self.firstname

class insubject(models.Model):
    section = models.CharField(max_length=100)
    course = models.CharField(max_length=100)    

class Subject(models.Model):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=100)
    section = models.ForeignKey(insubject, on_delete=models.CASCADE,)
    user = models.ForeignKey(User, on_delete=models.CASCADE,)

    def __str__(self):
        return self.name



    
    def __str__(self):
        return self.student