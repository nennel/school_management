"""
URL configuration for School project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from core import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.login , name='login'),
    path('signup.html', views.signup , name='signup'),
    path('home.html', views.home , name='home'),
    path('student.html', views.student , name='student'),
    path('teacher.html', views.teacher , name='teacher'),
    path('student.html', views.student , name='student'),
    path('classes.html', views.classes , name='classes'),
    path('attendance.html', views.attendance , name='attendance'),
    path('grades.html', views.grades , name='grades'),
    path('fees.html', views.fees , name='fees'),
    path('delete-student/<int:idnumber>/', views.delete_student, name='delete_student'),
    path('delete-subject/<int:id>/', views.delete_subject, name='delete_subject'),
    path('select_student.html', views.select_student, name="select_student"),
    path('addsub.html', views.addsub, name="addsub")



]
