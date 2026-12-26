"""Tiny SVG helper for exact solution figures (写法见 tools/analysis_guide_math.md).

Usage:
    import sys; sys.path.insert(0, "tools/figure")
    from svglib import Fig, RED, BLUE, GREEN, ORANGE, INK
    f = Fig(xmin=-4, xmax=4, ymin=-4, ymax=4, width=420)     # math coordinates, y up
    f.circle((0, 0), 3)                                       # original figure: ink
    f.seg(A, B); f.seg(O, D, color=RED, dash=True)            # auxiliary line: colour + dashed
    f.poly([D, B, G], fill=ORANGE)                            # light fill to highlight a triangle
    f.angle(B, A, D, color=BLUE)                              # arc at vertex B between rays BA, BD
    f.right_angle(E, D, B)                                    # right-angle mark at vertex E
    f.ticks(A, B, n=1, color=RED)                             # equal-length tick(s) on segment AB
    f.point(A, "A", dx=-14, dy=4)                             # dot + italic label (offset in px)
    f.label(P, "l", dx=6)                                     # label only
    f.axes(xlabel="x", ylabel="y")                            # coordinate axes with arrows + O
    f.plot(lambda x: -x*x+2*x+3, -1.5, 3.5)                   # function graph
    svg = f.svg()                                             # -> string for solution["figures"][i]["svg"]
Colours: INK #1f2937 (original), RED #e11d48, BLUE #2563eb, GREEN #16a34a (auxiliary), ORANGE #f59e0b / PURPLE #7c3aed (fills).
"""
import math

INK, RED, BLUE, GREEN, ORANGE, PURPLE, GRAY = "#1f2937", "#e11d48", "#2563eb", "#16a34a", "#f59e0b", "#7c3aed", "#9ca3af"


def _f(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class Fig:
    def __init__(self, xmin, xmax, ymin, ymax, width=420, pad=26):
        self.xmin, self.xmax, self.ymin, self.ymax, self.pad = xmin, xmax, ymin, ymax, pad
        self.k = (width - 2 * pad) / (xmax - xmin)
        self.W = width
        self.H = (ymax - ymin) * self.k + 2 * pad
        self.back, self.mid, self.front = [], [], []

    # --- coordinates
    def P(self, p):
        return (self.pad + (p[0] - self.xmin) * self.k, self.pad + (self.ymax - p[1]) * self.k)

    def _st(self, color, dash, w):
        d = ' stroke-dasharray="6 4"' if dash else ""
        return f'stroke="{color}" stroke-width="{w}"{d} fill="none" stroke-linecap="round" stroke-linejoin="round"'

    # --- primitives
    def seg(self, a, b, color=INK, dash=False, w=None):
        w = w or (1.8 if color != INK else 1.6)
        (x1, y1), (x2, y2) = self.P(a), self.P(b)
        self.mid.append(f'<line x1="{_f(x1)}" y1="{_f(y1)}" x2="{_f(x2)}" y2="{_f(y2)}" {self._st(color, dash, w)}/>')

    def line(self, a, b, t0=-0.3, t1=1.3, **kw):
        """Segment through a,b extended by parameters t0..t1 (t=0 at a, t=1 at b)."""
        p = (a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0)
        q = (a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1)
        self.seg(p, q, **kw)

    def polyline(self, pts, color=INK, dash=False, w=None, closed=False):
        w = w or (1.8 if color != INK else 1.6)
        s = " ".join(f"{_f(x)},{_f(y)}" for x, y in map(self.P, pts))
        tag = "polygon" if closed else "polyline"
        self.mid.append(f'<{tag} points="{s}" {self._st(color, dash, w)}/>')

    def poly(self, pts, fill=ORANGE, opacity=0.2, stroke=None, dash=False):
        s = " ".join(f"{_f(x)},{_f(y)}" for x, y in map(self.P, pts))
        st = f' stroke="{stroke}" stroke-width="1.4"' + (' stroke-dasharray="6 4"' if dash else "") if stroke else ' stroke="none"'
        self.back.append(f'<polygon points="{s}" fill="{fill}" fill-opacity="{opacity}"{st}/>')

    def circle(self, c, r, color=INK, dash=False, w=None, fill=None, opacity=0.15):
        w = w or (1.8 if color != INK else 1.6)
        (x, y) = self.P(c)
        fl = f' fill="{fill}" fill-opacity="{opacity}"' if fill else ' fill="none"'
        d = ' stroke-dasharray="6 4"' if dash else ""
        self.mid.append(f'<circle cx="{_f(x)}" cy="{_f(y)}" r="{_f(r * self.k)}" stroke="{color}" stroke-width="{w}"{d}{fl}/>')

    def arc(self, c, r, a0, a1, color=INK, dash=False, w=None):
        """Arc of circle centre c radius r from angle a0 to a1 (degrees, counter-clockwise, math orientation)."""
        w = w or (1.8 if color != INK else 1.6)
        n = max(8, int(abs(a1 - a0) / 3))
        pts = [(c[0] + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), c[1] + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
        self.polyline(pts, color=color, dash=dash, w=w)

    def plot(self, fn, x0, x1, color=INK, dash=False, n=160, w=None):
        pts = []
        for i in range(n + 1):
            x = x0 + (x1 - x0) * i / n
            try:
                y = fn(x)
            except (ZeroDivisionError, ValueError):
                if len(pts) > 1:
                    self.polyline(pts, color=color, dash=dash, w=w)
                pts = []
                continue
            if self.ymin - 1 <= y <= self.ymax + 1:
                pts.append((x, y))
            elif len(pts) > 1:
                self.polyline(pts, color=color, dash=dash, w=w); pts = []
            else:
                pts = []
        if len(pts) > 1:
            self.polyline(pts, color=color, dash=dash, w=w)

    def axes(self, xlabel="x", ylabel="y", origin=True, color=INK):
        o = self.P((0, 0))
        x0, x1 = self.P((self.xmin, 0))[0], self.P((self.xmax, 0))[0]
        y0, y1 = self.P((0, self.ymin))[1], self.P((0, self.ymax))[1]
        self.mid.append(f'<line x1="{_f(x0)}" y1="{_f(o[1])}" x2="{_f(x1)}" y2="{_f(o[1])}" stroke="{color}" stroke-width="1.2"/>')
        self.mid.append(f'<line x1="{_f(o[0])}" y1="{_f(y0)}" x2="{_f(o[0])}" y2="{_f(y1)}" stroke="{color}" stroke-width="1.2"/>')
        self.mid.append(f'<path d="M{_f(x1)},{_f(o[1])} l-8,-4 l0,8 z" fill="{color}"/>')
        self.mid.append(f'<path d="M{_f(o[0])},{_f(y1)} l-4,8 l8,0 z" fill="{color}"/>')
        self.front.append(self._text(x1 - 4, o[1] + 18, xlabel, INK))
        self.front.append(self._text(o[0] + 8, y1 + 6, ylabel, INK))
        if origin:
            self.front.append(self._text(o[0] - 14, o[1] + 16, "O", INK))

    def tick_x(self, x, text=None, color=INK):
        px, py = self.P((x, 0))
        self.mid.append(f'<line x1="{_f(px)}" y1="{_f(py - 3)}" x2="{_f(px)}" y2="{_f(py + 3)}" stroke="{color}" stroke-width="1.2"/>')
        if text is not None:
            self.front.append(self._text(px - 4, py + 16, str(text), color, italic=False, size=13))

    def tick_y(self, y, text=None, color=INK):
        px, py = self.P((0, y))
        self.mid.append(f'<line x1="{_f(px - 3)}" y1="{_f(py)}" x2="{_f(px + 3)}" y2="{_f(py)}" stroke="{color}" stroke-width="1.2"/>')
        if text is not None:
            self.front.append(self._text(px - 18, py + 4, str(text), color, italic=False, size=13))

    # --- marks
    def angle(self, v, a, b, color=BLUE, r=18, n=1, fill=False):
        """Arc mark at vertex v between rays v->a and v->b (r in px). n arcs for equal-angle groups."""
        (vx, vy), (ax, ay), (bx, by) = self.P(v), self.P(a), self.P(b)
        t1, t2 = math.atan2(ay - vy, ax - vx), math.atan2(by - vy, bx - vx)
        d = (t2 - t1) % (2 * math.pi)
        if d > math.pi:
            t1, t2, d = t2, t1, 2 * math.pi - d
        for i in range(n):
            rr = r + 4 * i
            p1 = (vx + rr * math.cos(t1), vy + rr * math.sin(t1))
            p2 = (vx + rr * math.cos(t1 + d), vy + rr * math.sin(t1 + d))
            path = f'M{_f(p1[0])},{_f(p1[1])} A{_f(rr)},{_f(rr)} 0 0,1 {_f(p2[0])},{_f(p2[1])}'
            if fill and i == 0:
                self.back.append(f'<path d="M{_f(vx)},{_f(vy)} L{_f(p1[0])},{_f(p1[1])} A{_f(rr)},{_f(rr)} 0 0,1 {_f(p2[0])},{_f(p2[1])} Z" fill="{color}" fill-opacity="0.22" stroke="none"/>')
            self.front.append(f'<path d="{path}" stroke="{color}" stroke-width="1.6" fill="none"/>')

    def right_angle(self, v, a, b, color=INK, s=10):
        (vx, vy), (ax, ay), (bx, by) = self.P(v), self.P(a), self.P(b)
        ua = ((ax - vx), (ay - vy)); la = math.hypot(*ua); ua = (ua[0] / la * s, ua[1] / la * s)
        ub = ((bx - vx), (by - vy)); lb = math.hypot(*ub); ub = (ub[0] / lb * s, ub[1] / lb * s)
        p1 = (vx + ua[0], vy + ua[1]); p2 = (vx + ua[0] + ub[0], vy + ua[1] + ub[1]); p3 = (vx + ub[0], vy + ub[1])
        self.front.append(f'<polyline points="{_f(p1[0])},{_f(p1[1])} {_f(p2[0])},{_f(p2[1])} {_f(p3[0])},{_f(p3[1])}" stroke="{color}" stroke-width="1.3" fill="none"/>')

    def ticks(self, a, b, n=1, color=RED, size=6):
        (x1, y1), (x2, y2) = self.P(a), self.P(b)
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy); ux, uy = dx / L, dy / L; nx, ny = -uy, ux
        for i in range(n):
            o = (i - (n - 1) / 2) * 4
            cx, cy = mx + ux * o, my + uy * o
            self.front.append(f'<line x1="{_f(cx - nx * size)}" y1="{_f(cy - ny * size)}" x2="{_f(cx + nx * size)}" y2="{_f(cy + ny * size)}" stroke="{color}" stroke-width="1.6"/>')

    # --- points & labels
    def _text(self, x, y, s, color, italic=True, size=16):
        st = ' font-style="italic"' if italic else ""
        s = s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
        return f'<text x="{_f(x)}" y="{_f(y)}" font-family="Times New Roman, serif"{st} font-size="{size}" fill="{color}">{s}</text>'

    def point(self, p, name=None, dx=6, dy=-6, color=INK, r=2.4, italic=True, size=16):
        x, y = self.P(p)
        self.front.append(f'<circle cx="{_f(x)}" cy="{_f(y)}" r="{r}" fill="{color}"/>')
        if name:
            self.front.append(self._text(x + dx, y + dy, name, color, italic, size))

    def label(self, p, text, dx=6, dy=-6, color=INK, italic=True, size=16):
        x, y = self.P(p)
        self.front.append(self._text(x + dx, y + dy, text, color, italic, size))

    def svg(self):
        body = "".join(self.back + self.mid + self.front)
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {_f(self.W)} {_f(self.H)}">{body}</svg>'


# --- geometry helpers
def foot(p, a, b):
    """Foot of perpendicular from p to line ab."""
    ax, ay = a; bx, by = b; px, py = p
    dx, dy = bx - ax, by - ay
    t = ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)
    return (ax + t * dx, ay + t * dy)


def inter(a, b, c, d):
    """Intersection of lines ab and cd."""
    x1, y1 = a; x2, y2 = b; x3, y3 = c; x4, y4 = d
    den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / den
    py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / den
    return (px, py)


def dist(a, b):
    return math.hypot(a[0] - b[0], a[1] - b[1])


def mid(a, b):
    return ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
