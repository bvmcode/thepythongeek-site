from flask import Blueprint, render_template


agentscoop_bp = Blueprint("agentscoop", __name__, url_prefix="/agentscoop")


@agentscoop_bp.route("/")
def blog():
    return render_template("agentscoop.html")
