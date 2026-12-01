def test_home_view(client):
    response = client.get("/")
    assert response.status_code == 200


def test_resume_view(client):
    response = client.get("/resume/")
    assert response.status_code == 200


def test_project_view(client):
    response = client.get("/project/")
    assert response.status_code == 200


def test_courses_view(client):
    response = client.get("/courses/")
    assert response.status_code == 200
    assert b"Rust for Python Data Engineers" in response.data
    assert b"The Architecture of Large Language Models" in response.data
    assert b"Claude Code" in response.data
    assert b"Fable 5.2" in response.data
    assert b"gpt-audio-1.5" in response.data
    assert b"Kokoro-82M" in response.data
    assert b"playlist?list=PLN5Ow_jC4Amk" in response.data
    assert b"playlist?list=PLNUPhIayvx0c" in response.data
    assert b"github.com/bvmcode/Rust-for-Python-Data-Engineers" in response.data
    assert b"The-Architecture-of-Large-Language-Models" in response.data
    assert b"<details" in response.data
    assert b"Why Rust?" in response.data
    assert b"Build a Tiny GPT From Scratch" in response.data


def test_hermes_blog_view(client):
    response = client.get("/hermes/")
    assert response.status_code == 200
    assert b"How AI News gets onto the site." in response.data
    assert b'href="/hermes/"' in response.data


def test_404_view(client):
    response = client.get("/blah/")
    assert response.status_code == 404
