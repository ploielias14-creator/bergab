"""Packt das fertige Spiel in eine einzige HTML-Datei, die ohne Internet per Doppelklick startet.
Aufruf im Hauptordner: python3 quelle/einzeldatei.py Slopestorm.html"""
import base64
import pathlib
import re
import sys

ordner = pathlib.Path(__file__).resolve().parent.parent
seite = (ordner / "index.html").read_text(encoding="utf-8")
three = (ordner / "three.min.js").read_text(encoding="utf-8")
assert "</script" not in three.lower()


def bild(name):
    return "data:image/png;base64," + base64.b64encode((ordner / name).read_bytes()).decode()


teile = seite.split('<script src="three.min.js"></script>')
assert len(teile) == 2, "three.min.js nicht gefunden"
seite = teile[0] + "<script>" + three + "</script>" + teile[1]
seite = re.sub(r'<link[^>]*rel="manifest"[^>]*>', "", seite)
seite = re.sub(r'(<link[^>]*href=")(icon-\d+\.png)"', lambda m: m[1] + bild(m[2]) + '"', seite)
pathlib.Path(sys.argv[1]).write_text(seite, encoding="utf-8")
