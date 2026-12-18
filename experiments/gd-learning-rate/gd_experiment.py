import json
import math
from pathlib import Path

# Requires NumPy: python -m pip install numpy
import numpy as np

OUT = Path(__file__).resolve().parent
OUT.mkdir(exist_ok=True)


def make_data(x, seed=7, noise=0.1):
    rng = np.random.default_rng(seed)
    y = 2.0 * x + 1.0 + rng.normal(0.0, noise, size=x.shape[0])
    return y


def loss_and_grad(x, y, w, b):
    pred = w * x + b
    err = pred - y
    loss = float(np.mean(err * err))
    dw = float(2.0 * np.mean(err * x))
    db = float(2.0 * np.mean(err))
    return loss, dw, db


def run(x, y, lr, steps=300, init=(0.0, 0.0), stop_loss=1e9):
    w, b = init
    losses = []
    diverged_at = None
    for step in range(steps + 1):
        loss, dw, db = loss_and_grad(x, y, w, b)
        if not math.isfinite(loss) or loss > stop_loss:
            diverged_at = step
            break
        losses.append(loss)
        if step == steps:
            break
        w -= lr * dw
        b -= lr * db
    return {
        "lr": lr,
        "steps": steps,
        "losses": losses,
        "final_w": w,
        "final_b": b,
        "diverged_at": diverged_at,
        "final_loss": losses[-1] if losses else None,
        "min_loss": min(losses) if losses else None,
    }


def hessian_info(x):
    X = np.column_stack([x, np.ones_like(x)])
    H = (2.0 / x.shape[0]) * (X.T @ X)
    vals = np.linalg.eigvalsh(H)
    lam_max = float(vals[-1])
    return H.tolist(), [float(v) for v in vals], lam_max, 2.0 / lam_max


x_raw = np.linspace(0.0, 1.0, 50)
y = make_data(x_raw)
x_scaled = 10.0 * x_raw
z = (x_raw - x_raw.mean()) / x_raw.std()
y_same = y

cases = {
    "raw_0.01": run(x_raw, y, 0.01),
    "raw_0.1": run(x_raw, y, 0.1),
    "raw_1.0": run(x_raw, y, 1.0),
    "scaled_x10_0.1": run(x_scaled, y, 0.1),
    "standardized_0.1": run(z, y, 0.1),
}

for label, x in [("raw", x_raw), ("scaled_x10", x_scaled), ("standardized", z)]:
    H, vals, lam, thr = hessian_info(x)
    cases[label + "_hessian"] = {
        "H": H,
        "eigenvalues": vals,
        "lambda_max": lam,
        "stable_lr_upper": thr,
    }

initial_loss, _, _ = loss_and_grad(x_raw, y, 0.0, 0.0)
summary = {
    "n": int(x_raw.shape[0]),
    "x_range": [float(x_raw.min()), float(x_raw.max())],
    "noise_std": 0.1,
    "seed": 7,
    "initial_loss": initial_loss,
    "cases": cases,
}
(OUT / "experiment_results.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")

print("initial loss:", round(initial_loss, 4))
print("n =", summary["n"], "x range", summary["x_range"])
for label in ["raw_0.01", "raw_0.1", "raw_1.0", "scaled_x10_0.1", "standardized_0.1"]:
    c = cases[label]
    print(f"{label:18s} lr={c['lr']:<5} final_loss={c['final_loss']} min_loss={c['min_loss']} diverged_at={c['diverged_at']} final_w={c['final_w']:.4f} final_b={c['final_b']:.4f}")
for label in ["raw_hessian", "scaled_x10_hessian", "standardized_hessian"]:
    h = cases[label]
    print(f"{label:22s} lambda_max={h['lambda_max']:.4f} stable_upper={h['stable_lr_upper']:.4f} eig={h['eigenvalues']}")
