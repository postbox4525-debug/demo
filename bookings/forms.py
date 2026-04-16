from django import forms
from .models import Student


class StudentRegistrationForm(forms.ModelForm):
    confirm_password = forms.CharField(
        label='Confirm Password',
        widget=forms.PasswordInput(attrs={'placeholder': 'Confirm password'}),
        required=True,
    )

    class Meta:
        model = Student
        fields = ['full_name', 'email', 'phone', 'department', 'password']
        widgets = {
            'full_name': forms.TextInput(attrs={'placeholder': 'John Doe'}),
            'email': forms.EmailInput(attrs={'placeholder': 'john@example.com'}),
            'phone': forms.TextInput(attrs={'placeholder': '(555) 123-4567'}),
            'password': forms.PasswordInput(attrs={'placeholder': 'Create password'}),
            'department': forms.Select(attrs={'placeholder': 'Select Department'}),
        }

    def clean(self):
        cleaned_data = super().clean()
        password = cleaned_data.get('password')
        confirm_password = cleaned_data.get('confirm_password')
        if password and confirm_password and password != confirm_password:
            self.add_error('confirm_password', 'Passwords do not match.')
        return cleaned_data
