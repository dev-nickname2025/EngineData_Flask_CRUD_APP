from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class EngineData(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    temperature = db.Column(db.Float)
    rpm = db.Column(db.Integer)
    fuel_level = db.Column(db.Float)
    status = db.Column(db.String(50))

    def to_dict(self):
        return {
            "id": self.id,
            "temperature": self.temperature,
            "rpm": self.rpm,
            "fuel_level": self.fuel_level,
            "status": self.status
        }