"""YouTube courses produced with Claude Code."""

from flask import Blueprint, render_template

from app.courses.catalog import COURSES


courses_bp = Blueprint("courses", __name__, url_prefix="/courses")


@courses_bp.route("/")
def index():
    """Render the course catalog."""
    return render_template(
        "courses.html",
        title="\\\\courses\\\\",
        title_img="project.png",
        courses=COURSES,
    )
