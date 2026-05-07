from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json


from pathlib import Path
BASE_DIR = Path(__file__).resolve().parent.parent

def load_data():
    with open(BASE_DIR / 'data.json', 'r', encoding='utf-8') as f:
        return json.load(f)


def index(request):
    data = load_data()
    return render(request, 'index.html', {'data': data})


def catalog(request):
    data = load_data()
    return render(request, 'catalog.html', {'data': data})


def order(request):
    return render(request, 'order.html')


def about(request):
    return render(request, 'about.html')


def api_books(request):
    data = load_data()
    return JsonResponse(data)


@csrf_exempt
def api_order(request):
    if request.method == 'POST':
        order_data = json.loads(request.body)
        return JsonResponse({'status': 'success', 'message': 'Buyurtma qabul qilindi', 'order': order_data})
    return JsonResponse({'error': 'Invalid method'}, status=400)
