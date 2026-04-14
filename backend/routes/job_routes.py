from flask import Blueprint, request, jsonify
from models import db, Job

job_bp = Blueprint('jobs', __name__)

VALID_STATUS = ["Applied", "Interview", "Rejected", "Offer"]

@job_bp.route('/jobs', methods=['POST'])
def add_job():
    data = request.json

    if data['status'] not in VALID_STATUS:
        return {"error": "Invalid status"}, 400

    job = Job(
        company=data['company'],
        role=data['role'],
        status=data['status'],
        date=data.get('date')
    )

    db.session.add(job)
    db.session.commit()

    return {"message": "Job added"}, 201


@job_bp.route('/jobs', methods=['GET'])
def get_jobs():
    jobs = Job.query.all()
    return jsonify([{
        "id": j.id,
        "company": j.company,
        "role": j.role,
        "status": j.status,
        "date": j.date
    } for j in jobs])


@job_bp.route('/jobs/<int:id>', methods=['PUT'])
def update_job(id):
    job = Job.query.get(id)
    data = request.json

    if data['status'] not in VALID_STATUS:
        return {"error": "Invalid status"}, 400

    job.status = data['status']
    db.session.commit()

    return {"message": "Updated"}


@job_bp.route('/jobs/<int:id>', methods=['DELETE'])
def delete_job(id):
    job = Job.query.get(id)
    db.session.delete(job)
    db.session.commit()

    return {"message": "Deleted"}