from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User
from django.contrib import messages
from .models import User,Subject, insubject

#Polymorphism
class BaseUser:
    def dashboard_redirect(self):
        return redirect('home')

class Student(BaseUser):
    def dashboard_redirect(self):
        return redirect('student')
    
class Teacher(BaseUser):
    def dashboard_redirect(self):
        return redirect('teacher')

def login(request):

    if request.method == 'POST':

        idnumber = request.POST.get('idnumber')
        password = request.POST.get('password')

        print("DEBUG idnumber:", idnumber)
        print("DEBUG password:", password)

        try:
            user = User.objects.get(idnumber=idnumber)
        except User.DoesNotExist:
            return render(request, 'login.html', {
                'error': 'ID number not found'
            })

        print("DB password:", user.password)

        if user.password == password:

            if user.role == "Student":
                return Student().dashboard_redirect()

            elif user.role == "Teacher":
                return Teacher().dashboard_redirect()

            else:
                return redirect('dashboard')

        else:
            return render(request, 'login.html', {
                'error': 'Incorrect password'
            })

    return render(request, 'login.html')

def signup(request):

    if request.method == 'POST':

        firstname = request.POST['firstname']
        lastname = request.POST['lastname']
        role = request.POST['role']
        department = request.POST['department']
        course = request.POST['course']
        gender = request.POST['gender']
        idnumber = request.POST['idnumber']
        password = request.POST['password']
        confirm_password = request.POST['confirm_password']

        user = User.objects.filter(idnumber=idnumber).first()

        # Check password match
        if password != confirm_password:
            messages.error(request, "Passwords do not match")
            return redirect('signup')

        # Check duplicate ID number
        if User.objects.filter(idnumber=idnumber).exists():
            messages.error(request, "ID number already exists")
            return redirect('signup')

        # Create user
        user = User.objects.create(
            firstname=firstname,
            lastname=lastname,
            role=role,
            idnumber=idnumber,
            password=password,
            department=department,
            gender=gender,
            course=course
        )

        user.save()

        messages.success(request, "Account created successfully")
        return redirect('login')

    return render(request, 'signup.html')


def home(request):
    Students = User.objects.filter(role="Student")
    return render(request, "home.html", {
        "students": Students
    })

def addsub(request):

    if request.method == 'POST':

        form_type = request.POST.get('form_type')

        # =========================
        # SECTION FORM
        # =========================
        if form_type == "section":

            section = request.POST.get('section')
            course = request.POST.get('course')

            if insubject.objects.filter(course=course).exists():
                messages.error(request, "Course already exists")
                return redirect('addsub')

            insubject.objects.create(
                section=section,
                course=course
            )

            messages.success(request, "Section added successfully")
            return redirect('addsub')

        # =========================
        # SUBJECT FORM
        # =========================
        elif form_type == "subject":

            name = request.POST.get('name')
            code = request.POST.get('code')
            teacher_id = request.POST.get('user')

            if Subject.objects.filter(code=code).exists():
                messages.error(request, "Code already exists")
                return redirect('addsub')

            teacher = User.objects.get(id=teacher_id)

            Subject.objects.create(
                name=name,
                code=code,
                user=teacher
            )

            messages.success(request, "Subject created successfully")
            return redirect('addsub')

    teachers = User.objects.filter(role="Teacher")
    subjects = Subject.objects.all()
    sections = insubject.objects.all()

    return render(request, "addsub.html", {
        "teachers": teachers,
        "subjects": subjects,
        "sections": sections
    })



def student(request):
    Students = User.objects.filter(role="Student")
    return render(request, 'student.html', {'students': Students})

def delete_student(request, id):
    if request.method == "POST":
        student = get_object_or_404(User, id=id)
        student.delete()
    return redirect('student')

def delete_subject(request, id):
    if request.method == "POST":
        subject = get_object_or_404(Subject, id=id)
        subject.delete()
    return redirect('addsub')

def select_student(request):

    subjects = Subject.objects.all()
    students = User.objects.filter(role="Student")


    return render(request, 'select_student.html', {
        'subjects': subjects,
        'students': students
    })



def teacher(request):
    return render(request,"teacher.html")

def classes(request):
    return render(request,"classes.html")

def attendance(request):
    return render(request,"attendance.html")

def grades(request):
    return render(request,"attendance.html")

def fees(request):
    return render(request,"fees.html")
# Create your views here.
