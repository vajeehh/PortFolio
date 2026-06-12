from django.shortcuts import render
from .forms import ContactForm
from django.shortcuts import render
from django.core.mail import send_mail
from django.contrib import messages

# Create your views here.

def home(request):
    return render(request, 'home.html')




