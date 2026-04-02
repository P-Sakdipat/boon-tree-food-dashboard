import os
import pandas as pd

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, 'data')
USERS_FILE = os.path.join(DATA_DIR, 'users.xlsx')
PRODUCTS_FILE = os.path.join(DATA_DIR, 'products.xlsx')

def init_db():
    if not os.path.exists(DATA_DIR):
        os.makedirs(DATA_DIR)
        
    if not os.path.exists(USERS_FILE):
        df_users = pd.DataFrame([
            {'id': 1, 'username': 'admin', 'password': 'password123', 'name': 'Administrator'},
        ])
        df_users.to_excel(USERS_FILE, index=False)
        
    if not os.path.exists(PRODUCTS_FILE):
        df_products = pd.DataFrame([
            {'id': 1, 'name': 'Boon Tree Cashew Nuts', 'category': 'Snacks', 'price': 150, 'cost': 90, 'stock': 50},
            {'id': 2, 'name': 'Organic Dried Mango', 'category': 'Fruits', 'price': 120, 'cost': 70, 'stock': 100},
            {'id': 3, 'name': 'Coconut Water', 'category': 'Beverages', 'price': 60, 'cost': 35, 'stock': 200},
            {'id': 4, 'name': 'Dried Banana', 'category': 'Fruits', 'price': 80, 'cost': 50, 'stock': 120},
        ])
        df_products.to_excel(PRODUCTS_FILE, index=False)

def get_users():
    init_db()
    return pd.read_excel(USERS_FILE).to_dict(orient='records')

def get_products():
    init_db()
    df = pd.read_excel(PRODUCTS_FILE)
    if 'id' in df.columns:
        df['id'] = df['id'].astype(int)
    return df.to_dict(orient='records')

def save_products(products):
    if not products:
         df = pd.DataFrame(columns=['id', 'name', 'category', 'price', 'cost', 'stock'])
    else:
         df = pd.DataFrame(products)
    df.to_excel(PRODUCTS_FILE, index=False)
