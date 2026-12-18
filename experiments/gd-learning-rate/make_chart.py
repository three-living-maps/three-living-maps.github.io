import json
import math
from pathlib import Path

BASE = Path(__file__).resolve().parent
data = json.loads((BASE / "experiment_results.json").read_text(encoding="utf-8"))
cases = data["cases"]

W, H = 900, 270
Y_MIN, Y_MAX = -3.3, 9.2
X_MAX = 300

COLORS = {
    "blue": "#2563eb",
    "green": "#059669",
    "red": "#dc2626",
    "purple": "#7c3aed",
    "amber": "#b45309",
    "ink": "#334155",
    "muted": "#64748b",
    "grid": "#e2e8f0",
    "floor": "#d97706",
}
FONT = "PingFang SC, Microsoft YaHei, Noto Sans SC, sans-serif"


def esc(s):
    return (str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def log_y(loss):
    return math.log10(max(loss, 1e-12))


def panel(x0, title, threshold, legend, curves, annotations):
    left = x0 + 52
    right = x0 + 428
    top = 54
    bottom = 224
    pw = right - left
    ph = bottom - top

    def x_of(step):
        return left + (step / X_MAX) * pw

    def y_of(loss):
        v = log_y(loss)
        v = max(Y_MIN, min(Y_MAX, v))
        return top + (Y_MAX - v) / (Y_MAX - Y_MIN) * ph

    out = []
    out.append(f'<rect x="{x0+4}" y="6" width="432" height="258" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>')
    out.append(f'<text x="{x0+18}" y="24" font-family="{FONT}" font-size="14.5" font-weight="700" fill="{COLORS["ink"]}">{esc(title)}</text>')
    out.append(f'<text x="{x0+428}" y="42" text-anchor="end" font-family="{FONT}" font-size="10.5" fill="{COLORS["muted"]}">{esc(threshold)}</text>')

    # legend (3 items, compact)
    lx = x0 + 18
    for i, (color, label, dash) in enumerate(legend):
        ly = 42
        out.append(f'<line x1="{lx}" y1="{ly-3}" x2="{lx+18}" y2="{ly-3}" stroke="{color}" stroke-width="2.6" {"stroke-dasharray=\"4 3\"" if dash else ""}/>')
        out.append(f'<text x="{lx+23}" y="{ly}" font-family="{FONT}" font-size="10.5" fill="{COLORS["ink"]}">{esc(label)}</text>')
        lx += 78

    # grid / axes
    for tick in [-3, 0, 3, 6, 9]:
        y = top + (Y_MAX - tick) / (Y_MAX - Y_MIN) * ph
        out.append(f'<line x1="{left}" y1="{y:.2f}" x2="{right}" y2="{y:.2f}" stroke="{COLORS["grid"]}" stroke-width="1"/>')
        sup = {-3: "⁻³", 0: "⁰", 3: "³", 6: "⁶", 9: "⁹"}[tick]
        out.append(f'<text x="{left-8}" y="{y+3.5:.2f}" text-anchor="end" font-family="{FONT}" font-size="10" fill="{COLORS["muted"]}">10{sup}</text>')
    for tick in [0, 100, 200, 300]:
        x = x_of(tick)
        out.append(f'<line x1="{x:.2f}" y1="{top}" x2="{x:.2f}" y2="{bottom}" stroke="#eef2f7" stroke-width="1"/>')
        out.append(f'<text x="{x:.2f}" y="{bottom+16}" text-anchor="middle" font-family="{FONT}" font-size="10" fill="{COLORS["muted"]}">{tick}</text>')
    out.append(f'<line x1="{left}" y1="{top}" x2="{left}" y2="{bottom}" stroke="#94a3b8" stroke-width="1.2"/>')
    out.append(f'<line x1="{left}" y1="{bottom}" x2="{right}" y2="{bottom}" stroke="#94a3b8" stroke-width="1.2"/>')
    out.append(f'<text x="{left+pw/2}" y="{bottom+28}" text-anchor="middle" font-family="{FONT}" font-size="10.5" fill="{COLORS["muted"]}">迭代步数</text>')
    out.append(f'<text x="{x0+10}" y="{top+ph/2}" text-anchor="middle" transform="rotate(-90 {x0+10} {top+ph/2})" font-family="{FONT}" font-size="10.5" fill="{COLORS["muted"]}">MSE loss（log₁₀）</text>')

    # noise floor
    floor_y = y_of(0.0077)
    out.append(f'<line x1="{left}" y1="{floor_y:.2f}" x2="{right}" y2="{floor_y:.2f}" stroke="{COLORS["floor"]}" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.7"/>')
    out.append(f'<text x="{right-4}" y="{floor_y-5:.2f}" text-anchor="end" font-family="{FONT}" font-size="9.5" fill="{COLORS["floor"]}">样本噪声下限 ≈ 0.0077</text>')

    # curves
    for key, color, dash, width in curves:
        losses = cases[key]["losses"]
        pts = []
        for step, loss in enumerate(losses):
            if step % 2 == 0 or step == len(losses) - 1:
                pts.append((x_of(step), y_of(loss)))
        if not pts:
            continue
        d = "M" + " L".join(f"{x:.2f} {y:.2f}" for x, y in pts)
        dash_attr = ' stroke-dasharray="5 3"' if dash else ""
        out.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"{dash_attr}/>')

    # divergence annotations
    for key, color, label in annotations:
        losses = cases[key]["losses"]
        last_step = len(losses) - 1
        x = x_of(last_step)
        y = y_of(losses[-1])
        out.append(f'<text x="{x:.2f}" y="{max(top+12, y-8):.2f}" text-anchor="middle" font-family="{FONT}" font-size="13" font-weight="700" fill="{color}">✕</text>')
        anchor = "start" if x < left + pw * 0.7 else "end"
        tx = x + 6 if anchor == "start" else x - 6
        out.append(f'<text x="{tx:.2f}" y="{max(top+30, y-20):.2f}" text-anchor="{anchor}" font-family="{FONT}" font-size="10" fill="{color}">{esc(label)}</text>')

    return "".join(out)


panel_a = panel(
    0,
    "A  同一数据 x∈[0,1]，只改学习率 η",
    "η 上界 2/λmax = 0.788",
    [
        (COLORS["blue"], "η=0.01", False),
        (COLORS["green"], "η=0.1", False),
        (COLORS["red"], "η=1.0", False),
    ],
    [
        ("raw_0.01", COLORS["blue"], False, 2.4),
        ("raw_0.1", COLORS["green"], False, 2.4),
        ("raw_1.0", COLORS["red"], False, 2.4),
    ],
    [
        ("raw_1.0", COLORS["red"], "第23步 >1e9"),
    ],
)

panel_b = panel(
    460,
    "B  同一 η=0.1，只改数据尺度",
    "x×10 上界 0.029",
    [
        (COLORS["green"], "原始 x", False),
        (COLORS["red"], "x×10", False),
        (COLORS["purple"], "z 标准化", True),
    ],
    [
        ("raw_0.1", COLORS["green"], False, 2.4),
        ("scaled_x10_0.1", COLORS["red"], False, 2.4),
        ("standardized_0.1", COLORS["purple"], True, 2.4),
    ],
    [
        ("scaled_x10_0.1", COLORS["red"], "第6步 >1e9"),
    ],
)

svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="梯度下降学习率实验曲线"><rect width="{W}" height="{H}" fill="#ffffff"/>{panel_a}{panel_b}</svg>'
(BASE / "chart.svg").write_text(svg, encoding="utf-8")
print("wrote chart.svg", len(svg))
