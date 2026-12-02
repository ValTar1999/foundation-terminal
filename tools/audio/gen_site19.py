"""Фон «Зона-19, ночная смена» для Терминала Фонда.
Подземный комплекс содержания: вентиляция, якоря Скрэнтона, громкая связь,
гермодвери, рации охраны, считыватели карт, далёкий скрежет бетона (SCP-173).
Выход: WAV стерео 44.1 кГц, бесшовная петля 120 с."""
import sys
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
LOOP, XF = 120.0, 4.0
N = int((LOOP + XF) * SR)
rng = np.random.default_rng(1924)  # год основания Повстанцев Хаоса
t = np.arange(N) / SR


def db(v): return 10 ** (v / 20)
def norm(x): return x / (np.sqrt(np.mean(x ** 2)) + 1e-12)
def sos(kind, f, order=2): return signal.butter(order, f, btype=kind, fs=SR, output="sos")
def lp(x, f, o=2): return signal.sosfilt(sos("low", f, o), x)
def hp(x, f, o=2): return signal.sosfilt(sos("high", f, o), x)
def bp(x, lo, hi, o=2): return signal.sosfilt(sos("band", [lo, hi], o), x)


def pink(n):
    w = rng.standard_normal(n)
    return signal.lfilter([0.049922035, -0.095993537, 0.050612699, -0.004408786],
                          [1, -2.494956002, 2.017265875, -0.522189400], w)


def slow(n, tau, depth):
    """Непериодические медленные колебания громкости."""
    step = 256
    c = rng.standard_normal(n // step + 2)
    k = max(2, int(tau * SR / step))
    win = np.hanning(k)
    c = np.convolve(c, win / win.sum(), mode="same")
    c /= np.max(np.abs(c)) + 1e-9
    return 1 + depth * np.interp(np.arange(n), np.arange(len(c)) * step, c)


def concrete_ir(rt60=1.9, length=2.6, seed=0):
    """Эхо длинных бетонных коридоров: долгий хвост, тёмный тембр, ранние отражения."""
    r = np.random.default_rng(seed)
    n = int(length * SR)
    tt = np.arange(n) / SR
    ir = r.standard_normal(n) * np.exp(-6.9 * tt / rt60)
    ir = lp(ir, 3500)
    for d, g in ((0.031, 0.6), (0.057, 0.45), (0.083, 0.35), (0.121, 0.3)):
        ir[int(d * SR)] += g * 6
    ir[: int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))
    return ir / np.sqrt(np.sum(ir ** 2))


IR_L, IR_R = concrete_ir(seed=1), concrete_ir(seed=2)


def place(at, x, buf):
    s = int(at * SR)
    e = min(N, s + len(x))
    buf[s:e] += x[: e - s]


def env(n, a, d):
    """Атака/спад в секундах."""
    e = np.ones(n)
    na, nd = int(a * SR), int(d * SR)
    e[:na] = np.linspace(0, 1, na)
    e[-nd:] *= np.linspace(1, 0, nd)
    return e


# ── постоянные слои (отдельно L/R для ширины) ──
def bed():
    # глубокая вентиляция подземного комплекса: тёмный ровный поток
    vent = norm(lp(bp(pink(N), 45, 420), 300)) * slow(N, 14, 0.05)
    # большие вентиляторы шахт: низкие тона с дрожанием
    fan = np.zeros(N)
    for f, g in ((29.5, 1.0), (59, 0.5), (88.5, 0.25)):
        ph = np.cumsum(2 * np.pi * (f + 0.3 * slow(N, 5, 1.0)) / SR)
        fan += g * np.sin(ph)
    # высокий воздушный шорох решёток
    grille = norm(bp(rng.standard_normal(N), 1800, 6500)) * slow(N, 10, 0.08)
    return vent, norm(fan), grille


VL, FL, GL = bed()
VR, FR, GR = bed()

# якоря Скрэнтона: стабилизаторы реальности — тихая медленная пульсация 73 Гц
pulse = (0.5 + 0.5 * np.sin(2 * np.pi * 0.42 * t)) ** 4
sra = (np.sin(2 * np.pi * 73 * t) + 0.35 * np.sin(2 * np.pi * 146.3 * t)
       + 0.12 * np.sin(2 * np.pi * 219.1 * t)) * (0.25 + 0.75 * pulse)
sra = norm(sra)

# лампы коридоров: тихий дроссель 100 Гц
buzz = sum((1 / h ** 1.2) * np.sin(2 * np.pi * 100 * h * t + rng.uniform(0, 6.28)) for h in range(1, 12))
buzz = norm(hp(buzz * (1 + 0.15 * norm(bp(rng.standard_normal(N), 60, 300))), 90))

# ── события (сухие, потом через бетонное эхо) ──
ev = np.zeros(N)

# 1) Громкая связь: сигнал + неразборчивое объявление вдали (18 с)
def chime(f0, dur=1.4):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = sum(g * np.sin(2 * np.pi * f0 * m * tt) for m, g in ((1, 1), (2.01, .4), (3.02, .15)))
    return 0.4 * x * np.exp(-tt / 0.45)

place(18.0, chime(659), ev); place(18.55, chime(523), ev); place(19.1, chime(440), ev)
n = int(4.2 * SR); tt = np.arange(n) / SR
syll = np.clip(np.sin(2 * np.pi * (4.2 + 0.8 * np.sin(2 * np.pi * 0.3 * tt)) * tt) + 0.3 * rng.standard_normal(n) * 0.0, 0, None)
syll *= (0.6 + 0.4 * (np.interp(tt, np.linspace(0, 4.2, 12), rng.uniform(0.2, 1, 12))))
voice = np.zeros(n)
src = rng.standard_normal(n) + 0.8 * signal.sawtooth(2 * np.pi * 118 * tt)
for f0, f1, g in ((550, 900, 1.0), (1100, 1700, 0.7), (2300, 2900, 0.35)):
    voice += g * bp(src, f0, f1)
voice = bp(voice * syll * env(n, .1, .4), 300, 3200)
place(20.0, 0.55 * norm(voice) * 0.25, ev)

# 2) Гермодверь шлюза: шипение гидравлики, ход, тяжёлый удар (41 с)
n = int(1.6 * SR); hiss = hp(rng.standard_normal(n), 1400) * env(n, .05, .9) * 0.18
place(41.0, hiss, ev)
n = int(2.2 * SR); tt = np.arange(n) / SR
travel = lp(rng.standard_normal(n), 160) * env(n, .3, .4) * 0.9 + 0.3 * np.sin(2 * np.pi * 37 * tt) * env(n, .3, .4)
place(41.8, travel, ev)
n = int(1.2 * SR); tt = np.arange(n) / SR
clunk = (np.sin(2 * np.pi * 48 * tt) * 1.6 + lp(rng.standard_normal(n), 900) * 0.8) * np.exp(-tt / 0.12)
place(44.0, clunk, ev)

# 3) Рация охраны: щелчок, помехи, обрывок голоса, щелчок (63 с)
def radio(dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    s = bp(rng.standard_normal(n), 900, 2600) * 0.5
    v = bp(rng.standard_normal(n) + signal.sawtooth(2 * np.pi * 135 * tt), 700, 2400)
    v *= np.clip(np.sin(2 * np.pi * 5.1 * tt), 0, None) * (tt > 0.15) * (tt < dur - 0.15)
    x = s * env(n, .01, .05) + 0.9 * v
    x = np.tanh(3 * x) * 0.5
    x[:60] += np.hanning(60) * 2
    x[-60:] += np.hanning(60) * 2
    return x

place(63.0, 1.6 * radio(1.3), ev); place(65.2, 1.6 * radio(0.9), ev)

# 4) Далёкий скрежет бетона по бетону — коротко, рывками (SCP-173) (82 с)
for k, at in enumerate((82.0, 82.9, 84.6)):
    n = int(rng.uniform(0.18, 0.3) * SR); tt = np.arange(n) / SR
    grit = 1 + 0.9 * np.sign(np.sin(2 * np.pi * rng.uniform(35, 60) * tt + rng.standard_normal(n) * 0.6))
    scr = bp(rng.standard_normal(n) * grit, 350, 2600) * env(n, .01, .06)
    place(at, 0.7 * scr, ev)

# 5) Считыватель ключ-карт: два писка и щелчок замка (99 с)
for at in (99.0, 99.16):
    n = int(0.09 * SR); tt = np.arange(n) / SR
    place(at, 0.25 * np.sin(2 * np.pi * 1760 * tt) * env(n, .003, .01), ev)
n = 300; place(99.5, hp(rng.standard_normal(n), 1200) * np.hanning(n) * 1.2, ev)

# 6) Стон конструкции под давлением грунта (110 с)
n = int(3.5 * SR); tt = np.arange(n) / SR
f = 56 - 7 * tt / 3.5
groan = np.sin(np.cumsum(2 * np.pi * f / SR)) * (1 + 0.4 * np.sin(2 * np.pi * 7 * tt))
groan = lp(groan + 0.3 * bp(rng.standard_normal(n), 80, 260), 400) * env(n, .8, 1.5)
place(110.0, 0.25 * groan, ev)

evL = signal.fftconvolve(ev, IR_L)[:N] * 0.85 + ev * 0.15
evR = signal.fftconvolve(ev * 0.9, IR_R)[:N] * 0.85 + ev * 0.12
evL, evR = lp(evL, 6000), lp(evR, 6000)
ev_gain = db(-12) / (np.sqrt(np.mean(evL ** 2)) + 1e-12) * np.sqrt(np.mean(VL ** 2))


def mix(V, F, G, E, w):
    return (db(-4) * V + db(-15) * F + db(-26) * G
            + db(-22) * sra * w + db(-32) * buzz
            + ev_gain * E)


st = np.stack([mix(VL, FL, GL, evL, 1.0), mix(VR, FR, GR, evR, 0.9)], axis=1)

# бесшовная петля
xf, ln = int(XF * SR), int(LOOP * SR)
fade = np.sin(np.linspace(0, np.pi / 2, xf))[:, None]
st = np.concatenate([st[:xf] * fade + st[ln:ln + xf] * np.cos(np.linspace(0, np.pi / 2, xf))[:, None], st[xf:ln]])

st *= db(-28) / np.sqrt(np.mean(st ** 2))
pk = np.max(np.abs(st))
if pk > db(-2):
    st *= db(-2) / pk
out = sys.argv[1] if len(sys.argv) > 1 else "site19.wav"
wavfile.write(out, SR, (st * 32767).astype(np.int16))
print("rms", round(20 * np.log10(np.sqrt(np.mean(st ** 2))), 1), "peak", round(20 * np.log10(pk if pk <= db(-2) else db(-2)), 1), "sec", len(st) / SR)
