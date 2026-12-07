"""Convert Austrian state GeoJSON to compact SVG paths (TypeScript module)."""
import json, math, sys

src, out = sys.argv[1], sys.argv[2]
g = json.load(open(src, encoding="latin-1"))

SLUG = {
    "1": "burgenland", "2": "kaernten", "3": "niederoesterreich", "4": "oberoesterreich",
    "5": "salzburg-land", "6": "steiermark", "7": "tirol", "8": "vorarlberg", "9": "wien",
}

W = 1000.0
LAT0 = math.radians(47.6)
pts = []
for f in g["features"]:
    for poly in f["geometry"]["coordinates"]:
        for ring in poly:
            pts.extend(ring)
lons = [p[0] for p in pts]; lats = [p[1] for p in pts]
minx, maxx = min(lons), max(lons)
miny, maxy = min(lats), max(lats)
kx = math.cos(LAT0)
k = W / ((maxx - minx) * kx)
H = (maxy - miny) * k

def proj(lon, lat):
    return ((lon - minx) * kx * k, (maxy - lat) * k)

def ring_path(ring):
    out_pts = []
    for lon, lat in ring:
        x, y = proj(lon, lat)
        if out_pts and math.hypot(x - out_pts[-1][0], y - out_pts[-1][1]) < 1.4:
            continue
        out_pts.append((x, y))
    if len(out_pts) < 4:
        return ""
    s = "M" + " ".join(f"{x:.1f},{y:.1f}" for x, y in out_pts) + "Z"
    return s.replace(".0,", ",").replace(".0 ", " ").replace(".0Z", "Z")

paths = {}
for f in g["features"]:
    iso = f["properties"]["iso"]
    d = "".join(ring_path(r) for poly in f["geometry"]["coordinates"] for r in poly)
    paths[SLUG[iso]] = d

CITIES = {
    "wien": (48.2082, 16.3738), "graz": (47.0707, 15.4395), "linz": (48.3069, 14.2858),
    "salzburg": (47.8095, 13.0550), "innsbruck": (47.2692, 11.4041), "klagenfurt": (46.6247, 14.3053),
    "villach": (46.6111, 13.8558), "wels": (48.1575, 14.0289), "st-poelten": (48.2047, 15.6256),
    "dornbirn": (47.4125, 9.7417), "wiener-neustadt": (47.8151, 16.2465), "steyr": (48.0427, 14.4213),
    "feldkirch": (47.2379, 9.5980), "bregenz": (47.5031, 9.7471), "leoben": (47.3765, 15.0914),
    "eisenstadt": (47.8456, 16.5233),
}
cities = {s: [round(c, 1) for c in proj(lon, lat)] for s, (lat, lon) in CITIES.items()}

with open(out, "w", encoding="utf-8") as fh:
    fh.write("// Generiert aus GeoJSON-TopoJSON-Austria (Flooh Perlot, CC BY 4.0),\n")
    fh.write("// Basis: Statistik Austria – data.statistik.gv.at (CC BY 4.0).\n")
    fh.write("// Neu erzeugen: scripts/geo2svg.py – nicht von Hand bearbeiten.\n\n")
    fh.write(f"export const MAP_VIEWBOX = '0 0 {W:.0f} {H:.0f}'\n\n")
    fh.write("export const STATE_PATHS: Record<string, string> = ")
    fh.write(json.dumps(paths, ensure_ascii=False, indent=2))
    fh.write("\n\nexport const CITY_POINTS: Record<string, [number, number]> = ")
    fh.write(json.dumps(cities, indent=2))
    fh.write("\n")
print("viewBox", W, H, "bytes", sum(len(v) for v in paths.values()))
