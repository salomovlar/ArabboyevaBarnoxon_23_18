from flask import Flask, render_template, jsonify, request, redirect, url_for
import json

app = Flask(__name__)

# Load data from JSON
def load_data():
    with open('data.json', 'r', encoding='utf-8') as f:
        return json.load(f)

@app.route('/')
def index():
    data = load_data()
    return render_template('index.html', data=data)

@app.route('/catalog')
def catalog():
    data = load_data()
    return render_template('catalog.html', data=data)

@app.route('/order')
def order():
    return render_template('order.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/api/books')
def api_books():
    data = load_data()
    return jsonify(data)

@app.route('/api/order', methods=['POST'])
def api_order():
    order_data = request.get_json()
    return jsonify({'status': 'success', 'message': 'Buyurtma qabul qilindi', 'order': order_data})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
