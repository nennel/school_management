from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from .models import User, Subject, insubject, Grade, Attendance, User
from django.contrib.auth import logout
from datetime import date

# =========================
# OOP / Polymorphism Logic
# =========================
class BaseUser:
    def dashboard_redirect(self):
        return redirect('home')

class StudentRole(BaseUser): 
    def dashboard_redirect(self):
        return redirect('student')
    
class TeacherRole(BaseUser): 
    def dashboard_redirect(self):
        return redirect('teacher')

# =========================
# Authentication
# =========================
def login(request):
    if request.method == 'POST':
        idnumber = request.POST.get('idnumber')
        password = request.POST.get('password')
        try:
            user = User.objects.get(idnumber=idnumber)
            if user.password == password:
                request.session['user_id'] = user.id
                if user.role == "Student":
                    return StudentRole().dashboard_redirect()
                return redirect('home')
            messages.error(request, 'Incorrect password')
        except User.DoesNotExist:
            messages.error(request, 'ID number not found')
    return render(request, 'login.html')

def signup(request):
    if request.method == 'POST':
        data = request.POST
        if data['password'] == data['confirm_password']:
            User.objects.create(
                firstname=data['firstname'], lastname=data['lastname'],
                idnumber=data['idnumber'], gender=data['gender'],
                role=data['role'], course=data.get('course'),
                department=data['department'], password=data['password']
            )
            return redirect('login')
        messages.error(request, "Passwords do not match")
    return render(request, 'signup.html')

# =========================
# Attendance Logic (Manage & Check)
# =========================
def attendance(request):
    all_classes = insubject.objects.all()
    selected_class_id = request.GET.get('class_id')
    students = None
    selected_class = None

    if selected_class_id:
        selected_class = get_object_or_404(insubject, id=selected_class_id)
        # I-filter ang students base sa ilang course/section alignment
        students = User.objects.filter(role="Student", course=selected_class.section)

    if request.method == "POST":
        classroom_id = request.POST.get('classroom_id')
        current_class = get_object_or_404(insubject, id=classroom_id)
        target_students = User.objects.filter(role="Student", course=current_class.section)
        
        for s in target_students:
            status = request.POST.get(f'status_{s.id}')
            if status:
                Attendance.objects.update_or_create(
                    student=s, classroom=current_class, date=date.today(),
                    defaults={'status': status}
                )
        messages.success(request, "Attendance saved successfully!")
        return redirect(f'/attendance/?class_id={classroom_id}')

    return render(request, "attendance.html", {
        'classes': all_classes, 
        'students': students, 
        'selected_class': selected_class,
        'today': date.today()
    })

# =========================
# Classes Management (Add & Delete)
# =========================
def classes(request): 
    if request.method == "POST":
        insubject.objects.create(
            section=request.POST.get('class_name'), 
            course=request.POST.get('room_number')  
        )
        messages.success(request, "Class added successfully!")
        return redirect('classes')
    
    return render(request, "classes.html", {
        'classes': insubject.objects.all(),
        'teachers': User.objects.filter(role="Teacher")
    })

def delete_class(request, id):
    # I-check ang role gikan sa session
    user_id = request.session.get('user_id')
    user = User.objects.get(id=user_id)

    if user.role == "Student":
        messages.error(request, "Wala kay permission sa pag-delete!")
        return redirect('home')

    cls = get_object_or_404(insubject, id=id)
    cls.delete()
    return redirect('classes')

# =========================
# Management Functions
# =========================
def home(request):
    context = {
        'students_count': User.objects.filter(role="Student").count(),
        'teachers_count': User.objects.filter(role="Teacher").count(),
        'classes_count': insubject.objects.count(),
        'total_students': User.objects.filter(role="Student").count(), 
    }
    return render(request, 'home.html', context)

def student(request):
    return render(request, "student.html", {'students': User.objects.filter(role="Student")})

def add_student(request):
    if request.method == "POST":
        User.objects.create(
            firstname=request.POST.get('firstname'), lastname=request.POST.get('lastname'),
            idnumber=request.POST.get('idnumber'), department=request.POST.get('department'),
            course=request.POST.get('course'), role="Student"
        )
    return redirect('student')

def delete_student(request, id):
    get_object_or_404(User, id=id).delete()
    return redirect('student')

def teacher(request):
    return render(request, "teacher.html", {'teachers': User.objects.filter(role="Teacher")})

def add_teacher(request):
    if request.method == "POST":
        User.objects.create(
            firstname=request.POST.get('firstname'), lastname=request.POST.get('lastname'),
            idnumber=request.POST.get('idnumber'), role="Teacher"
        )
    return redirect('teacher')

# =========================
# Grades & Subjects
# =========================
def addsub(request):
    if request.method == "POST":
        Subject.objects.create(
            name=request.POST.get('name'), code=request.POST.get('code'),
            section_id=request.POST.get('section'), user_id=request.POST.get('user')
        )
        return redirect('addsub')
    return render(request, "addsub.html", {
        'subjects': Subject.objects.all(),
        'teachers': User.objects.filter(role="Teacher"),
        'sections': insubject.objects.all()
    })

def select_student(request):
    if request.method == "POST":
        student_obj = User.objects.get(id=request.POST.get('student_id'))
        subject_obj = Subject.objects.get(id=request.POST.get('sub'))
        Grade.objects.get_or_create(student=student_obj, subject=subject_obj)
        return redirect('grades')
    return render(request, 'select_student.html', {
        'subjects': Subject.objects.all(), 
        'students': User.objects.filter(role="Student")
    })

def grades(request):
    grades = Grade.objects.all().select_related('student')
    return render(request, 'grades.html', {'grades': grades})

def save_grade(request):
    if request.method == "POST":
        grade_ids = request.POST.getlist('grade_ids')
        
        if grade_ids:
            for g_id in grade_ids:
                grade_obj = Grade.objects.filter(id=g_id).first()
                
                if grade_obj:
                    try:
                        asst = request.POST.get(f'assignment_{g_id}', 0)
                        mid = request.POST.get(f'midterm_{g_id}', 0)
                        fin = request.POST.get(f'final_{g_id}', 0)
                        
                        grade_obj.assignment = float(asst) if asst else 0
                        grade_obj.midterm = float(mid) if mid else 0
                        grade_obj.final = float(fin) if fin else 0
                        grade_obj.save()
                    except ValueError:
                        continue
            
            messages.success(request, "Grades updated successfully!")

        idnumber = request.POST.get('idnumber')
        if idnumber:
            try:
                student = User.objects.get(idnumber=idnumber, role="Student")
                grade_obj, created = Grade.objects.get_or_create(student=student)
                asst_new = request.POST.get('assignment', 0)
                mid_new = request.POST.get('midterm', 0)
                fin_new = request.POST.get('final', 0)
                
                grade_obj.assignment = float(asst_new) if asst_new else 0
                grade_obj.midterm = float(mid_new) if mid_new else 0
                grade_obj.final = float(fin_new) if fin_new else 0
                grade_obj.save()
                
                if created:
                    messages.success(request, f"New record created for {idnumber}")
                else:
                    messages.success(request, f"Record updated for {idnumber}")
                    
            except User.DoesNotExist:
                messages.error(request, f"Error: Student with ID {idnumber} not found.")

        return redirect('grades')

def logout_view(request):
    logout(request)
    return redirect('login')

def fees(request):
    return render(request, "fees.html")