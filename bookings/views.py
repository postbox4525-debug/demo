from django.contrib import messages
from django.shortcuts import redirect, render

from .forms import StudentRegistrationForm
from .models import Student


def home_view(request):
    return render(request, 'home.html')


def register_view(request):
    form = StudentRegistrationForm(request.POST or None)
    if request.method == 'POST' and form.is_valid():
        form.save()
        messages.success(request, 'Registration completed successfully.')
        return redirect('home')

    return render(request, 'register.html', {'form': form})


def login_view(request):
    error = None
    email = ''
    if request.method == 'POST':
        email = request.POST.get('email', '').strip()
        password = request.POST.get('password', '')

        if not email or not password:
            error = 'Please enter both email and password.'
        else:
            student = Student.objects.filter(email=email, password=password).first()
            if student:
                request.session['student_id'] = student.id
                messages.success(request, f'Welcome back, {student.full_name}!')
                return redirect('home')
            error = 'Email or password is incorrect.'

    return render(request, 'login.html', {'error': error, 'email': email})


def book_lab_view(request):
    return render(request, 'book_lab.html')
