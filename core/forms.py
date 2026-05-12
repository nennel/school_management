from django.forms import ModelForm, TextInput, PasswordInput
from .models import User

class UserForm(ModelForm):
    class Meta:
        model = User
        fields = ['firstname', 'lastname', 'gender', 'password', 'department', 'course', 'role', 'idnumber']
        widgets = {
            'firstname': TextInput(attrs={'class': 'form-control'}),
            'lastname': TextInput(attrs={'class': 'form-control'}),
            'gender': TextInput(attrs={'class': 'form-control'}),
            'password': PasswordInput(attrs={'class': 'form-control'}),
            'department': TextInput(attrs={'class': 'form-control'}),
            'course': TextInput(attrs={'class': 'form-control'}),
            'role': TextInput(attrs={'class': 'form-control'}),
            'idnumber': TextInput(attrs={'class': 'form-control'}),

        }