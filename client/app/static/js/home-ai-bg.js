(function () {
    "use strict";

    var canvas = document.getElementById("home-ai-bg");
    if (!canvas) {
        return;
    }

    var ctx = canvas.getContext("2d", { alpha: false });
    var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var reducedMotion = motionQuery.matches;
    var width = 0;
    var height = 0;
    var dpr = 1;
    var stars = [];
    var nodes = [];
    var pulses = [];
    var rafId = 0;
    var running = false;
    var lastTime = 0;

    function linkDistance() {
        return Math.min(190, Math.max(110, width * 0.14));
    }

    function buildStars() {
        var count = Math.max(90, Math.min(460, Math.round(width * height / 3800)));
        var i;
        var roll;
        stars = [];
        for (i = 0; i < count; i += 1) {
            roll = Math.random();
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: roll > 0.985 ? 1.8 : roll > 0.9 ? 1.15 : 0.45 + Math.random() * 0.45,
                phase: Math.random() * Math.PI * 2,
                speed: 0.0012 + Math.random() * 0.0035,
                warm: Math.random() < 0.08,
                blue: Math.random() < 0.14,
                cross: roll > 0.988,
            });
        }
    }

    function buildNodes() {
        var count = Math.max(34, Math.min(62, Math.round(width * height / 24000)));
        var i;
        nodes = [];
        pulses = [];
        for (i = 0; i < count; i += 1) {
            nodes.push({
                i: i,
                x: Math.random() * width,
                y: 36 + Math.random() * Math.max(40, height - 72),
                phase: Math.random() * Math.PI * 2,
                neighbors: [],
            });
        }
        linkNodes();
        seedPulses();
    }

    function build() {
        buildStars();
        buildNodes();
    }

    function seedPulses() {
        var i;
        var from;
        pulses = [];
        if (nodes.length < 2) {
            return;
        }
        for (i = 0; i < 14; i += 1) {
            from = nodes[(Math.random() * nodes.length) | 0];
            pulses.push({
                from: from.i,
                to: from.neighbors.length
                    ? from.neighbors[(Math.random() * from.neighbors.length) | 0]
                    : (from.i + 1) % nodes.length,
                t: Math.random() * 0.85,
                duration: 900 + Math.random() * 800,
            });
        }
    }

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        if (width < 1 || height < 1) {
            return;
        }
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        build();
    }

    function linkNodes() {
        var maxDist = linkDistance();
        var maxDistSq = maxDist * maxDist;
        var i;
        var j;
        var n;
        var other;
        var dx;
        var dy;
        var distSq;
        var bestA;
        var bestB;
        var distA;
        var distB;
        for (i = 0; i < nodes.length; i += 1) {
            nodes[i].neighbors = [];
        }
        for (i = 0; i < nodes.length; i += 1) {
            n = nodes[i];
            bestA = -1;
            bestB = -1;
            distA = maxDistSq;
            distB = maxDistSq;
            for (j = 0; j < nodes.length; j += 1) {
                if (i === j) {
                    continue;
                }
                other = nodes[j];
                dx = n.x - other.x;
                dy = n.y - other.y;
                distSq = dx * dx + dy * dy;
                if (distSq < distA) {
                    distB = distA;
                    bestB = bestA;
                    distA = distSq;
                    bestA = j;
                } else if (distSq < distB) {
                    distB = distSq;
                    bestB = j;
                }
            }
            if (bestA !== -1) {
                n.neighbors.push(bestA);
            }
            if (bestB !== -1) {
                n.neighbors.push(bestB);
            }
        }
    }

    function moveNodes(time, dt) {
        var step = reducedMotion ? 0 : dt / 1000;
        var i;
        var n;
        var angle;
        for (i = 0; i < nodes.length; i += 1) {
            n = nodes[i];
            angle = Math.sin(n.x * 0.0026 + time * 0.00026) * Math.PI
                + Math.cos(n.y * 0.0032 - time * 0.0002) * 1.2;
            n.x += Math.cos(angle) * 16 * step;
            n.y += Math.sin(angle) * 11 * step;
            if (n.x < -24) {
                n.x = width + 24;
            } else if (n.x > width + 24) {
                n.x = -24;
            }
            if (n.y < 16) {
                n.y = height - 16;
            } else if (n.y > height - 16) {
                n.y = 16;
            }
        }
    }

    function controlPoint(a, b, time) {
        var start = a.i < b.i ? a : b;
        var end = a.i < b.i ? b : a;
        var mx = (start.x + end.x) * 0.5;
        var my = (start.y + end.y) * 0.5;
        var dx = end.x - start.x;
        var dy = end.y - start.y;
        var len = Math.hypot(dx, dy) || 1;
        var bow = Math.sin(time * 0.001 + start.phase + end.phase) * Math.min(16, len * 0.1);
        return {
            start: start,
            end: end,
            x: mx - (dy / len) * bow,
            y: my + (dx / len) * bow,
        };
    }

    function quadPoint(a, c, b, t) {
        var u = 1 - t;
        return {
            x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
            y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
        };
    }

    function retarget(pulse) {
        var origin = nodes[pulse.to] || nodes[pulse.from];
        var options = origin && origin.neighbors.length ? origin.neighbors : null;
        pulse.from = origin ? origin.i : 0;
        if (!options) {
            pulse.to = (pulse.from + 1) % nodes.length;
        } else {
            pulse.to = options[(Math.random() * options.length) | 0];
        }
        if (pulse.to === pulse.from) {
            pulse.to = (pulse.from + 1) % nodes.length;
        }
        pulse.t = 0;
        pulse.duration = 900 + Math.random() * 800;
    }

    function updatePulses(dt) {
        var i;
        var pulse;
        var a;
        var b;
        var dx;
        var dy;
        var maxDist;
        if (!nodes.length) {
            return;
        }
        maxDist = linkDistance() * 1.35;
        for (i = pulses.length - 1; i >= 0; i -= 1) {
            pulse = pulses[i];
            a = nodes[pulse.from];
            b = nodes[pulse.to];
            if (!a || !b) {
                retarget(pulse);
                continue;
            }
            dx = a.x - b.x;
            dy = a.y - b.y;
            if (dx * dx + dy * dy > maxDist * maxDist) {
                retarget(pulse);
                continue;
            }
            if (!reducedMotion) {
                pulse.t += dt / pulse.duration;
            }
            if (pulse.t >= 1) {
                retarget(pulse);
            }
        }
    }

    function drawNebula(x, y, radius, color) {
        var glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
        glow.addColorStop(0, color);
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }

    function drawSpace(time) {
        var bg = ctx.createRadialGradient(
            width * 0.5,
            height * 0.32,
            0,
            width * 0.5,
            height * 0.42,
            Math.max(width, height) * 0.78
        );
        var i;
        var star;
        var twinkle;
        var color;
        bg.addColorStop(0, "#121a2c");
        bg.addColorStop(0.42, "#080d18");
        bg.addColorStop(1, "#03050a");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);
        drawNebula(width * 0.22, height * 0.28, Math.max(width, height) * 0.32, "rgba(46, 78, 150, 0.16)");
        drawNebula(width * 0.78, height * 0.7, Math.max(width, height) * 0.36, "rgba(72, 48, 120, 0.1)");

        for (i = 0; i < stars.length; i += 1) {
            star = stars[i];
            twinkle = reducedMotion
                ? 0.75
                : 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(time * star.speed + star.phase));
            if (star.warm) {
                color = "rgba(255, 236, 196, " + twinkle + ")";
            } else if (star.blue) {
                color = "rgba(186, 214, 255, " + twinkle + ")";
            } else {
                color = "rgba(255, 255, 255, " + twinkle + ")";
            }
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
            ctx.fill();
            if (star.cross) {
                ctx.strokeStyle = "rgba(255, 255, 255, " + (twinkle * 0.7) + ")";
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(star.x - star.r * 3.2, star.y);
                ctx.lineTo(star.x + star.r * 3.2, star.y);
                ctx.moveTo(star.x, star.y - star.r * 3.2);
                ctx.lineTo(star.x, star.y + star.r * 3.2);
                ctx.stroke();
            }
        }
    }

    function drawLinks(time) {
        var seen = {};
        var i;
        var j;
        var n;
        var other;
        var key;
        var dist;
        var maxDist;
        var curve;
        var alpha;
        maxDist = linkDistance();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (i = 0; i < nodes.length; i += 1) {
            n = nodes[i];
            for (j = 0; j < n.neighbors.length; j += 1) {
                other = nodes[n.neighbors[j]];
                if (!other) {
                    continue;
                }
                key = n.i < other.i ? n.i + "-" + other.i : other.i + "-" + n.i;
                if (seen[key]) {
                    continue;
                }
                seen[key] = true;
                dist = Math.hypot(n.x - other.x, n.y - other.y);
                if (dist > maxDist) {
                    continue;
                }
                curve = controlPoint(n, other, time);
                alpha = 0.16 + (1 - dist / maxDist) * 0.5;
                ctx.beginPath();
                ctx.moveTo(curve.start.x, curve.start.y);
                ctx.quadraticCurveTo(curve.x, curve.y, curve.end.x, curve.end.y);
                ctx.strokeStyle = "rgba(120, 170, 230, " + (alpha * 0.35) + ")";
                ctx.lineWidth = 2.2;
                ctx.stroke();
                ctx.strokeStyle = "rgba(226, 238, 255, " + alpha + ")";
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }

    function drawPulses(time) {
        var i;
        var pulse;
        var a;
        var b;
        var curve;
        var along;
        var point;
        var trail;
        var s;
        var samples = [0, 0.08, 0.16];
        var sizes = [2.8, 2.1, 1.4];
        var colors = ["#ffffff", "rgba(220, 236, 255, 0.8)", "rgba(180, 210, 255, 0.35)"];
        for (i = 0; i < pulses.length; i += 1) {
            pulse = pulses[i];
            a = nodes[pulse.from];
            b = nodes[pulse.to];
            if (!a || !b) {
                continue;
            }
            curve = controlPoint(a, b, time);
            along = a.i < b.i ? pulse.t : 1 - pulse.t;
            for (s = 0; s < samples.length; s += 1) {
                trail = a.i < b.i ? along - samples[s] : along + samples[s];
                if (trail <= 0 || trail >= 1) {
                    continue;
                }
                point = quadPoint(curve.start, curve, curve.end, trail);
                ctx.beginPath();
                ctx.arc(point.x, point.y, sizes[s], 0, Math.PI * 2);
                ctx.fillStyle = colors[s];
                ctx.fill();
            }
        }
    }

    function drawNodes(time) {
        var i;
        var n;
        var twinkle;
        var flash;
        var arm;
        for (i = 0; i < nodes.length; i += 1) {
            n = nodes[i];
            twinkle = reducedMotion
                ? 0.7
                : 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(time * 0.0055 + n.phase * 5), 1.4);
            flash = reducedMotion
                ? 0
                : Math.pow(Math.max(0, Math.sin(time * 0.01 + n.phase * 8)), 12);
            ctx.beginPath();
            ctx.arc(n.x, n.y, 4 + twinkle * 3.5, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(170, 205, 255, " + (0.08 + twinkle * 0.16) + ")";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(n.x, n.y, 1.6 + twinkle * 0.7 + flash * 1.2, 0, Math.PI * 2);
            ctx.fillStyle = flash > 0.2 ? "#ffffff" : "#e7f1ff";
            ctx.fill();
            ctx.lineWidth = 1;
            ctx.strokeStyle = "rgba(255, 255, 255, " + (0.7 + flash * 0.3) + ")";
            ctx.stroke();
            if (flash > 0.2) {
                arm = 3 + flash * 7;
                ctx.strokeStyle = "rgba(255, 255, 255, " + Math.min(1, flash + 0.2) + ")";
                ctx.beginPath();
                ctx.moveTo(n.x - arm, n.y);
                ctx.lineTo(n.x + arm, n.y);
                ctx.moveTo(n.x, n.y - arm);
                ctx.lineTo(n.x, n.y + arm);
                ctx.stroke();
            }
        }
    }

    function draw(time) {
        if (width < 1 || height < 1) {
            return;
        }
        drawSpace(time);
        drawLinks(time);
        drawPulses(time);
        drawNodes(time);
    }

    function frame(now) {
        var dt = lastTime ? Math.min(34, now - lastTime) : 16.7;
        lastTime = now;
        if (!running) {
            return;
        }
        moveNodes(now, dt);
        linkNodes();
        updatePulses(dt);
        draw(now);
        rafId = window.requestAnimationFrame(frame);
    }

    function start() {
        if (running || reducedMotion) {
            return;
        }
        running = true;
        lastTime = 0;
        rafId = window.requestAnimationFrame(frame);
    }

    function stop() {
        running = false;
        if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
        }
    }

    function renderStill() {
        linkNodes();
        draw(1800);
    }

    function onMotionChange() {
        reducedMotion = motionQuery.matches;
        if (reducedMotion) {
            stop();
            renderStill();
        } else {
            start();
        }
    }

    resize();
    if (reducedMotion) {
        renderStill();
    } else {
        start();
    }

    window.addEventListener("resize", function () {
        resize();
        if (reducedMotion) {
            renderStill();
        }
    });

    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            stop();
        } else if (!reducedMotion) {
            start();
        }
    });

    if (motionQuery.addEventListener) {
        motionQuery.addEventListener("change", onMotionChange);
    } else if (motionQuery.addListener) {
        motionQuery.addListener(onMotionChange);
    }
}());
