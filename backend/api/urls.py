from django.urls import path
from . import views

urlpatterns = [
    path('login/', views.login_view, name='login'),
    path('products/', views.product_list, name='product-list'),
    path('products/<int:pk>/', views.product_detail, name='product-detail'),
    path('dashboard/', views.dashboard_stats, name='dashboard-stats'),
]
