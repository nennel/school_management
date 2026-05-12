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
    path('signup/', views.signup , name='signup'),
    path('home/', views.home , name='home'),
    path('student/', views.student , name='student'),
    path('add-student/', views.add_student, name='add_student'),
    path('delete-student/<int:id>/', views.delete_student, name='delete_student'),
    path('teacher/', views.teacher , name='teacher'),
    path('add-teacher/', views.add_teacher, name='add_teacher'),
    path('classes/', views.classes , name='classes'),
    path('attendance/', views.attendance , name='attendance'),
    path('fees/', views.fees , name='fees'),
    path('grades/', views.grades, name='grades'),
    path('save-grade/', views.save_grade, name='save_grade'),
    path('addsub/', views.addsub, name="addsub"),
    path('select-student/', views.select_student, name='select_student'),
    path('logout/', views.logout_view, name='logout'),
]
