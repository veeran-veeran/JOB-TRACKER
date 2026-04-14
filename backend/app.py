from flask import Flask, request
from flask_cors import CORS
from models import db, Job
from routes.job_routes import job_bp

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///jobs.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

CORS(app)
db.init_app(app)

app.register_blueprint(job_bp)

# ✅ UPDATE JOB
@app.route('/jobs/<int:id>', methods=['PUT'])
def update_job(id):
    job = Job.query.get(id)
    if not job:
        return {"error": "Job not found"}, 404

    data = request.get_json()
    job.status = data.get("status", job.status)

    db.session.commit()
    return {"message": "Updated"}

# ✅ DELETE JOB
@app.route('/jobs/<int:id>', methods=['DELETE'])
def delete_job(id):
    job = Job.query.get(id)
    if not job:
        return {"error": "Job not found"}, 404

    db.session.delete(job)
    db.session.commit()

    return {"message": "Job deleted"}

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)