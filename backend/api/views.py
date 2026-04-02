from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .excel_db import get_users, get_products, save_products

@api_view(['POST'])
def login_view(request):
    data = request.data
    username = data.get('username')
    password = data.get('password')
    
    users = get_users()
    for user in users:
        if str(user['username']) == str(username) and str(user['password']) == str(password):
            return Response({'message': 'Login successful', 'user': {'id': user['id'], 'name': user['name']}})
            
    return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['GET', 'POST'])
def product_list(request):
    if request.method == 'GET':
        products = get_products()
        return Response(products)
        
    elif request.method == 'POST':
        products = get_products()
        new_product = request.data
        
        # Auto-increment ID
        new_id = max([int(p.get('id', 0)) for p in products]) + 1 if products else 1
        
        product_to_save = {
            'id': new_id,
            'name': new_product.get('name', ''),
            'category': new_product.get('category', 'Other'),
            'price': float(new_product.get('price', 0)),
            'cost': float(new_product.get('cost', 0)),
            'stock': int(new_product.get('stock', 0)),
        }
        
        products.append(product_to_save)
        save_products(products)
        return Response(product_to_save, status=status.HTTP_201_CREATED)

@api_view(['PUT', 'DELETE'])
def product_detail(request, pk):
    products = get_products()
    product_index = next((index for (index, d) in enumerate(products) if int(d["id"]) == int(pk)), None)
    
    if product_index is None:
        return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)
        
    if request.method == 'PUT':
        updated_data = request.data
        
        products[product_index] = {
            'id': pk,
            'name': updated_data.get('name', products[product_index].get('name')),
            'category': updated_data.get('category', products[product_index].get('category')),
            'price': float(updated_data.get('price', products[product_index].get('price'))),
            'cost': float(updated_data.get('cost', products[product_index].get('cost'))),
            'stock': int(updated_data.get('stock', products[product_index].get('stock'))),
        }
        save_products(products)
        return Response(products[product_index])
        
    elif request.method == 'DELETE':
        products.pop(product_index)
        save_products(products)
        return Response(status=status.HTTP_204_NO_CONTENT)

@api_view(['GET'])
def dashboard_stats(request):
    products = get_products()
    
    total_products = len(products)
    total_stock_value = sum(float(p.get('cost', 0)) * int(p.get('stock', 0)) for p in products)
    total_potential_revenue = sum(float(p.get('price', 0)) * int(p.get('stock', 0)) for p in products)
    expected_profit = total_potential_revenue - total_stock_value
    
    # Category breakdown for chart
    categories = {}
    for p in products:
        c = str(p.get('category', 'Uncategorized'))
        profit = (float(p.get('price', 0)) - float(p.get('cost', 0))) * int(p.get('stock', 0))
        categories[c] = categories.get(c, 0) + profit
        
    chart_data = [{'name': k, 'profit': v} for k, v in categories.items()]
    
    return Response({
        'totalProducts': total_products,
        'expectedProfit': expected_profit,
        'totalStockValue': total_stock_value,
        'profitByCategory': chart_data
    })
