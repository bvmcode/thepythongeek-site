from hashlib import sha256


def test_home_view(client):
    response = client.get("/")
    assert response.status_code == 200
    assert b"Barry" in response.data and b"Martin" in response.data
    assert b'href="mailto:bvmcode@thepythongeek.com"' in response.data
    for path in ["/resume/", "/agentscoop/", "/hermes/", "/ai-news/"]:
        assert f'href="{path}"' in response.text
    assert "My Hermes Agent" in response.text
    assert "Courses" not in response.text
    assert "/courses/" not in response.text
    assert "plotly" not in response.text.lower()


def test_home_studio_animation(client):
    html = client.get("/").text
    video = html.split('<video id="studio"', 1)[1].split(">", 1)[0]
    poster = client.get("/static/images/studio.webp")
    assert poster.mimetype == "image/webp"
    poster_url = f"/static/images/studio.webp?v={sha256(poster.data).hexdigest()[:8]}"
    assert f'as="image" href="{poster_url}"' in html
    assert f'poster="{poster_url}"' in video
    assert f'<img class="studio" src="{poster_url}"' in html
    version = sha256(client.get("/static/images/studio.mp4").data).hexdigest()[:8]
    assert f'src="/static/images/studio.mp4?v={version}"' in video
    assert 'preload="none"' in video
    assert all(attr in video.split() for attr in ("muted", "loop", "playsinline"))
    assert "autoplay" not in video
    assert 'aria-controls="studio" aria-label="Play studio animation" hidden' in html
    assert 'src="/static/js/studio.js"' in html
    assert client.get("/static/js/studio.js").status_code == 200


def test_studio_video_supports_range_requests(client):
    response = client.get("/static/images/studio.mp4", headers={"Range": "bytes=0-15"})
    assert response.status_code == 206
    assert response.mimetype == "video/mp4"
    assert response.data[4:8] == b"ftyp"


def test_resume_view(client):
    response = client.get("/resume/")
    assert response.status_code == 200
    assert b'href="/static/barry_martin_resume.pdf"' in response.data
    assert client.get("/static/barry_martin_resume.pdf").mimetype == "application/pdf"


def test_project_view(client):
    response = client.get("/project/")
    assert response.status_code == 200


def test_agentscoop_blog_view(client):
    response = client.get("/agentscoop/")
    assert response.status_code == 200
    assert 'href="/agentscoop/" aria-current="page"' in response.text
    assert "https://github.com/bvmcode/agentscoop_cli" in response.text
    assert "Real-time terminal observability for AI agent development." in response.text
    assert "<code>agentscoop run agent.py</code>" in response.text
    assert "from agentscoop import trace" in response.text
    assert "with trace():\n    result = agent.invoke(inputs)" in response.text
    assert "agentscoop run --metadata-only agent.py" in response.text


def test_agentscoop_trace_example(client):
    response = client.get("/agentscoop/")
    assert "Illustrative trace" in response.text
    assert "read_ci_log" in response.text and "build_id=latest" in response.text
    assert "Build #1843 passed" in response.text
    assert 'href="/static/examples/agent.py" download' in response.text
    assert "uv run agentscoop run agent.py --build 1842 --fixed" in response.text
    assert client.get("/static/examples/agent.py").status_code == 200


def test_courses_removed(client):
    assert client.get("/courses/").status_code == 404


def test_hermes_blog_view(client):
    response = client.get("/hermes/")
    assert response.status_code == 200
    assert "<title>My Hermes Agent | The Python Geek</title>" in response.text
    assert "Hermes Setup" not in response.text
    assert "How AI News gets onto the site" in response.text
    assert 'src="/static/images/hermes.webp"' in response.text
    assert client.get("/static/images/hermes.webp").mimetype == "image/webp"
    assert 'href="#architecture"' in response.text and 'id="architecture"' in response.text
    assert b'href="/hermes/"' in response.data


def test_404_view(client):
    response = client.get("/blah/")
    assert response.status_code == 404
    assert b"Page not found" in response.data
    assert b'href="/"' in response.data
