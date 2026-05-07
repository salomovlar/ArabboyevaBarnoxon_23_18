from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('catalog', views.catalog, name='catalog'),
    path('order', views.order, name='order'),
    path('about', views.about, name='about'),
    path('api/books', views.api_books, name='api_books'),
    path('api/order', views.api_order, name='api_order'),
]
