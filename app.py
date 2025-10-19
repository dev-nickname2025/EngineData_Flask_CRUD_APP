from flask import Flask, request, jsonify, render_template
from models import db, EngineData
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///app.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)
with app.app_context():
    db.create_all()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/engine', methods=['POST'])
def add_engine_data():
    data = request.get_json()
    new_data = EngineData (
        temperature = data['temperature'],
        rpm = data['rpm'],
        fuel_level = data['fuel_level'],
        status = data['status']
    )
    db.session.add(new_data)
    db.session.commit()
    return jsonify({"message": "Data added successfully!", "data": new_data.to_dict()}), 201

@app.route('/api/engine', methods=['GET'])
def get_engine_data():
    all_data = EngineData.query.all()
    return jsonify([d.to_dict() for d in all_data])

@app.route('/api/engine/<int:id>', methods=['PUT'])
def update_engine_data(id):
    data = request.get_json()
    edit_data = EngineData.query.get(id)
    if not edit_data:
        return jsonify({"error": "Not found"}), 404
    
    edit_data.temperature = data['temperature']
    edit_data.rpm = data['rpm']
    edit_data.fuel_level = data['fuel_level']
    edit_data.status = data['status']
    db.session.commit()
    return jsonify({"message": "Engine Data updated successfully!"}), 200 

@app.route('/api/engine/<int:id>', methods=['DELETE'])
def delete_engine_data(id): 
    data = EngineData.query.get(id)
    if not data:
        return jsonify({"error": "Data not found!"}), 404
    db.session.delete(data)
    db.session.commit()
    return jsonify({"message": "Data Deleted Successfully!"})

if __name__ == '__main__':
    app.run(debug=True)