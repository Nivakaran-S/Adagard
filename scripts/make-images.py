"""Draws the site's illustrations into public/images. Run from the project root: python scripts/make-images.py"""
import math
import pathlib
import random
import re
import xml.dom.minidom

LINE, GLOW = "#4fc3cf", "#a6eef4"
OUT = pathlib.Path("public/images")


def rect(x, y, w, h, r=14, o=1, fill="none"):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" opacity="{o}"/>'


def circ(x, y, r, o=1, fill="none"):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" opacity="{o}"/>'


def path(d, o=1, fill="none"):
    return f'<path d="{d}" fill="{fill}" opacity="{o}"/>'


def wave(x0, x1, y, amp, cycles, o=1, noise=0):
    rnd = random.Random(int(y + amp + cycles))
    pts = [f"{x:.0f} {y + amp * math.sin((x - x0) / (x1 - x0) * cycles * 6.283) + rnd.uniform(-noise, noise):.1f}" for x in range(x0, x1 + 1, 6)]
    return path("M" + " L".join(pts), o)


def arcs(x, y, n=3):
    return "".join(path(f"M{x} {y - r} A{r} {r} 0 0 1 {x + r} {y}", 0.9 - i * 0.22) for i, r in enumerate(range(40, 40 + n * 34, 34)))


def chip(x, y, s):
    pins = "".join(path(f"M{x + i} {y}v-18 M{x + i} {y + s}v18 M{x} {y + i}h-18 M{x + s} {y + i}h18", 0.6) for i in range(20, s, 24))
    return rect(x, y, s, s, 10) + rect(x + 22, y + 22, s - 44, s - 44, 6, 0.5) + pins


def board():
    traces = "".join(path(f"M190 {y}H{260 + i * 14}l40 40H520l30 -30H610", 0.45) + circ(190, y, 6, 1, GLOW) for i, y in enumerate(range(170, 400, 44)))
    return rect(150, 110, 500, 290, 20) + traces + chip(345, 190, 120)


def band():
    return (rect(300, 90, 200, 320, 90, 0.35) + rect(285, 165, 230, 170, 36) + wave(310, 490, 250, 34, 3) + arcs(520, 190))


def tracker():
    return rect(250, 210, 180, 130, 24) + circ(300, 275, 22) + circ(300, 275, 6, 1, GLOW) + path("M430 240h50v-90", 0.8) + arcs(480, 150, 4) + path("M120 400q180 -70 330 -20t240 -40", 0.4)


def rotation():
    rings = "".join(f'<ellipse cx="400" cy="250" rx="190" ry="{ry}" fill="none" opacity="0.8" transform="rotate({a} 400 250)"/>' for ry, a in ((70, 0), (70, 60), (70, 120)))
    return rings + chip(355, 205, 90) + path("M590 250l-14 -18 M590 250l14 -18", 1)


def breathing():
    return path("M330 120c-60 20 -90 100 -80 260h300c10 -160 -20 -240 -80 -260q-70 50 -140 0", 0.6) + rect(245, 240, 310, 40, 18) + wave(90, 710, 430, 26, 4, 1)


def field():
    hills = path("M0 420q200 -80 400 -20t400 -30", 0.5) + path("M0 460q250 -60 800 -10", 0.3)
    leaves = "".join(path(f"M{x} 400v-70 q-40 -10 -44 -44 q40 2 44 44 q4 -42 44 -44 q-4 34 -44 44", 0.8) for x in (170, 260, 640))
    return hills + leaves + rect(370, 210, 90, 120, 16) + path("M415 330v70 M415 210v-60") + arcs(415, 150) + rect(340, 110, 0, 0)


def pedal():
    knobs = "".join(circ(x, 180, 30) + path(f"M{x} 180l14 -22") for x in (325, 400, 475))
    return rect(265, 100, 270, 330, 28) + knobs + circ(400, 355, 38) + circ(400, 355, 20, 0.7) + wave(70, 250, 265, 34, 3, 0.7) + wave(550, 730, 265, 34, 3, 0.7)


def controller():
    gear = "".join(path(f"M{230 + 80 * math.cos(a):.0f} {250 + 80 * math.sin(a):.0f}L{230 + 105 * math.cos(a):.0f} {250 + 105 * math.sin(a):.0f}") for a in (i * math.pi / 6 for i in range(12)))
    return circ(230, 250, 80) + circ(230, 250, 28) + gear + path("M335 250h120") + rect(455, 180, 200, 140, 16) + wave(475, 635, 250, 30, 2)


def dashboard():
    bars = "".join(rect(200 + i * 34, 360 - h, 20, h, 4, 0.8, "rgba(79,195,207,0.35)") for i, h in enumerate((60, 95, 70, 130, 110, 160)))
    return rect(160, 90, 480, 320, 20) + path("M160 140h480", 0.5) + circ(190, 115, 6) + circ(212, 115, 6) + bars + circ(540, 250, 62, 0.4) + path("M540 188a62 62 0 0 1 54 93") + wave(200, 600, 175, 14, 3, 0.7, 4)


def drone():
    arms = path("M400 250L250 160 M400 250L550 160 M400 250L250 340 M400 250L550 340")
    rotors = "".join(f'<ellipse cx="{x}" cy="{y}" rx="80" ry="22" fill="none" opacity="0.7"/>' + circ(x, y, 10, 1, GLOW) for x in (250, 550) for y in (160, 340))
    return arms + rotors + rect(345, 210, 110, 80, 20) + circ(400, 250, 16)


def phone():
    return rect(320, 60, 160, 380, 28) + path("M375 80h50", 0.6) + wave(340, 460, 190, 30, 2) + "".join(rect(340, y, 120, 34, 8, 0.6) for y in (260, 310, 360)) + arcs(495, 170)


def filters():
    axes = path("M140 90v310h520", 0.5)
    return axes + wave(160, 640, 180, 40, 6, 0.4, 26) + path("M160 310h180c70 0 90 -150 140 -150s60 150 160 190")


def antenna():
    meander = "M250 380V150" + "".join(f"h45v200h45v-200" for _ in range(3)) + "h45v200"
    return rect(200, 110, 380, 310, 18, 0.35) + path(meander) + circ(250, 380, 10, 1, GLOW) + arcs(590, 180, 4)


def smith():
    loops = "".join(circ(550 - r, 250, r, 0.6) for r in (170, 120, 75, 38))
    return circ(380, 250, 170) + loops + path("M210 250h340", 0.6) + path("M290 140q150 10 130 100t-80 40") + circ(340, 280, 9, 1, GLOW)


def bench():
    return rect(130, 130, 300, 220, 18) + rect(155, 155, 190, 130, 8, 0.6) + wave(165, 335, 220, 34, 2) + "".join(circ(390, y, 16) for y in (180, 230, 280)) + path("M430 300q90 60 140 -20") + rect(570, 210, 90, 70, 8) + path("M615 210v-90") + arcs(615, 120, 2)


def cost():
    return "".join(f'<ellipse cx="260" cy="{y}" rx="90" ry="28" fill="#0c1f24"/>' for y in (370, 335, 300, 265, 230)) + rect(410, 150, 250, 240, 16) + "".join(path(f"M440 {y}h{w}") for y, w in ((195, 190), (240, 150), (285, 170), (340, 80)))


def emc():
    return path("M400 90l150 55v100c0 90 -70 140 -150 170c-80 -30 -150 -80 -150 -170V145z") + chip(350, 200, 100) + "".join(wave(80, 215, y, 14, 3, 0.6) for y in (190, 250, 310)) + "".join(wave(585, 720, y, 3, 3, 0.4) for y in (190, 250, 310))


ART = {
    "services": {"pcb-design": board, "embedded-iot": lambda: chip(300, 150, 200) + arcs(560, 150, 3), "sensor-fusion-dsp": filters, "mobile-apps": phone, "full-stack-dashboards": dashboard, "simulations": rotation},
    "industries": {"wearables-health": band, "trackers-iot": tracker, "sports": drone, "industrial": controller, "audio": pedal, "agritech": field},
    "projects": {"motion-wearable": band, "long-range-tracker": tracker, "rotation-sensor": rotation, "breathing-monitor": breathing, "field-monitor": field, "effects-pedal": pedal, "machine-controller": controller, "fleet-dashboard": dashboard, "training-drone": drone},
    "blog": dict(zip(
        ["designing-a-sub-ghz-pcb-antenna", "choosing-a-balun-for-a-sub-ghz-radio", "questions-to-ask-a-firmware-partner", "why-small-antennas-need-a-counterpoise", "pcb-design-for-drones", "designing-boards-to-pass-emc-testing", "gps-tracker-hardware-choices", "impedance-matching-on-rf-boards", "imu-sensor-fusion-for-motion-tracking", "building-a-lorawan-device", "low-power-design-for-battery-devices", "matching-network-tuning-with-a-nanovna", "measuring-a-small-antenna", "what-drives-the-cost-of-pcb-design", "stm32wl-and-lora-design", "an-antenna-tuning-procedure-step-by-step"],
        [antenna, board, phone, antenna, drone, emc, tracker, smith, rotation, field, filters, bench, smith, cost, lambda: chip(300, 150, 200) + arcs(560, 150, 4), bench],
    )),
}


def svg(body, seed):
    rnd = random.Random(seed)
    dots = "".join(circ(rnd.randint(20, 780), rnd.randint(20, 480), rnd.choice((2, 3)), 0.35, LINE) for _ in range(28))
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">'
        '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#050e15"/><stop offset=".55" stop-color="#0c1f24"/><stop offset="1" stop-color="#0f3a40"/></linearGradient>'
        '<radialGradient id="halo"><stop stop-color="#4fc3cf" stop-opacity=".28"/><stop offset="1" stop-color="#4fc3cf" stop-opacity="0"/></radialGradient>'
        '<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#4fc3cf" stroke-opacity=".09"/></pattern></defs>'
        '<rect width="800" height="500" fill="url(#bg)"/><rect width="800" height="500" fill="url(#grid)"/><circle cx="400" cy="250" r="280" fill="url(#halo)"/>'
        f'{dots}<g stroke="{LINE}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>'
    )


if __name__ == "__main__":
    content = pathlib.Path("app/content.ts").read_text(encoding="utf-8")
    for kind, items in ART.items():
        (OUT / kind).mkdir(parents=True, exist_ok=True)
        for slug, draw in items.items():
            text = svg(draw(), slug)
            xml.dom.minidom.parseString(text)
            (OUT / kind / f"{slug}.svg").write_text(text, encoding="utf-8")
    # self-check: every id the site links to has an image
    slug = lambda t: re.sub(r"[^a-z0-9]+", "-", t.lower())
    ids = re.findall(r'\bid: "([a-z0-9-]+)"', content) + re.findall(r'"id": "([a-z0-9-]+)"', content) + [slug(t) for t in re.findall(r'"title": "([^"]+)", "body": "[^"]*", "text"', content)]
    missing = [i for i in ids if not any(i in items for items in ART.values())]
    assert len(ids) == 37 and not missing, (len(ids), missing)
    print(sum(map(len, ART.values())), "images written")
