"""Генерация фона «ночь в пустом офисе» для Терминала Фонда.
Выход: ambience.wav (стерео, 44.1 кГц), бесшовная петля."""
import sys
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
LOOP = 96.0          # длина петли, с
XF = 4.0             # кроссфейд для бесшовной склейки, с
N = int((LOOP + XF) * SR)
rng = np.random.default_rng(19)
t = np.arange(N) / SR


def pink(n):
    """Розовый шум через фильтр Пола Келлета (приближение)."""
    w = rng.standard_normal(n)
    b = [0.049922035, -0.095993537, 0.050612699, -0.004408786]
    a = [1, -2.494956002, 2.017265875, -0.522189400]
    return signal.lfilter(b, a, w)


def smooth_rand(n, tau_s, depth):
    """Медленные непериодические колебания (не «волны»): сглаженный случайный процесс."""
    k = max(1, int(tau_s * SR / 64))
    coarse = rng.standard_normal(n // 64 + 2)
    coarse = np.convolve(coarse, np.hanning(k * 2) / np.hanning(k * 2).sum(), mode="same")
    coarse /= np.max(np.abs(coarse)) + 1e-9
    x = np.interp(np.arange(n), np.arange(len(coarse)) * 64, coarse)
    return 1 + depth * x


def bp(x, lo, hi, order=2):
    sos = signal.butter(order, [lo, hi], btype="band", fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def lp(x, f, order=2):
    return signal.sosfilt(signal.butter(order, f, btype="low", fs=SR, output="sos"), x)


def hp(x, f, order=2):
    return signal.sosfilt(signal.butter(order, f, btype="high", fs=SR, output="sos"), x)


def norm(x):
    return x / (np.sqrt(np.mean(x ** 2)) + 1e-12)


def db(v):
    return 10 ** (v / 20)


def room_ir(rt60=0.55, length=0.9):
    """Импульсная характеристика небольшого офиса: экспоненциально затухающий шум."""
    n = int(length * SR)
    tt = np.arange(n) / SR
    ir = rng.standard_normal(n) * np.exp(-6.9 * tt / rt60)
    ir = lp(ir, 5200)
    ir[:int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))  # первые отражения
    ir /= np.sqrt(np.sum(ir ** 2))
    return ir


IR = room_ir()


def reverb(x, wet=0.6):
    y = signal.fftconvolve(x, IR)[: len(x)]
    return (1 - wet) * x + wet * y


def chan(seed_shift):
    # 1. Комнатный тон: тихий розовый шум, срезанный сверху и снизу
    room = norm(lp(hp(pink(N), 35), 7000)) * smooth_rand(N, 6, 0.06)
    # 2. Кондиционер / приточка: ровный поток воздуха 120–900 Гц, лёгкий резонанс воздуховода
    air = norm(bp(pink(N), 120, 900))
    duct = norm(bp(rng.standard_normal(N), 225, 250, order=2))
    air = norm(air + 0.35 * duct) * smooth_rand(N, 9, 0.08)
    # 3. Очень далёкий город за окном: низкий гул + редкие проезжающие машины
    city = norm(lp(pink(N), 220, order=3))
    cars = np.ones(N) * 0.25
    for c in rng.uniform(5, LOOP + XF - 5, size=4):
        w = rng.uniform(2.5, 4.5)
        cars += 0.35 * np.exp(-0.5 * ((t - c) / w) ** 2)
    city *= cars
    return room, air, city


L = chan(0)
R = chan(1)

# 4. Лампы дневного света: 100 Гц и гармоники, с «зернистостью» дросселя
buzz = np.zeros(N)
for h in range(1, 14):
    amp = 1 / h ** 1.15 * (1.6 if h in (2, 3, 5) else 1)
    jitter = np.cumsum(rng.standard_normal(N)) * 2e-6
    buzz += amp * np.sin(2 * np.pi * 100 * h * t + jitter + rng.uniform(0, 6.28))
grit = 1 + 0.18 * norm(bp(rng.standard_normal(N), 80, 400))
buzz = norm(hp(buzz * grit, 90))
# одно короткое подмигивание лампы около 63 с
fl = np.ones(N)
for k in range(7):
    s = int((63.0 + k * 0.075 + rng.uniform(0, 0.03)) * SR)
    fl[s:s + int(0.035 * SR)] = rng.uniform(0.0, 0.3)
crack = np.zeros(N)
for k in range(5):
    s = int((63.0 + k * 0.08) * SR)
    crack[s:s + 40] = rng.standard_normal(40) * np.hanning(40)
buzz = buzz * fl
crack = norm(hp(crack, 1500)) if np.any(crack) else crack

# 5. Электрические настенные часы: тик раз в секунду
tick_src = np.zeros(N)
for sec in range(int(LOOP + XF)):
    s = int((sec + 0.37) * SR)
    tick_src[s] = 1.0 if sec % 2 == 0 else 0.8
clicks = np.zeros(N)
for f0, q, g in ((2100, 18, 1.0), (3400, 22, 0.7), (5300, 25, 0.45), (850, 10, 0.35)):
    b, a = signal.iirpeak(f0, q, fs=SR)
    clicks += g * signal.lfilter(b, a, tick_src)
clicks = reverb(clicks, wet=0.45)

# 6. Далёкая дверь где-то на этаже (~41 с)
door = np.zeros(N)
s = int(41.2 * SR)
n = int(0.5 * SR)
tt = np.arange(n) / SR
door[s:s + n] = (np.sin(2 * np.pi * 62 * tt) + 0.5 * rng.standard_normal(n)) * np.exp(-tt / 0.08)
door = reverb(lp(door, 300), wet=0.85)

# Сведение (уровни относительно комнатного тона)
def mix(room, air, city, pan):
    return (db(-6) * room
            + db(-3) * air
            + db(-16) * city
            + db(-24) * buzz
            + db(-30) * crack
            + db(-16) * norm(clicks) * pan
            + db(-14) * norm(door))

outL = mix(*L, 1.0)
outR = mix(*R, 0.75)
st = np.stack([outL, outR], axis=1)

# Бесшовная петля: хвост плавно перетекает в начало (равная мощность)
xf = int(XF * SR)
loop_n = int(LOOP * SR)
fade = np.sin(np.linspace(0, np.pi / 2, xf))[:, None]
head = st[:xf] * fade + st[loop_n:loop_n + xf] * (1 - fade ** 2) ** 0.5
st = np.concatenate([head, st[xf:loop_n]])

# Громкость: RMS около −30 dBFS, пики не выше −3 dBFS
st *= db(-30) / np.sqrt(np.mean(st ** 2))
peak = np.max(np.abs(st))
if peak > db(-3):
    st *= db(-3) / peak
out = sys.argv[1] if len(sys.argv) > 1 else "ambience.wav"
wavfile.write(out, SR, (st * 32767).astype(np.int16))
print("rms dBFS", 20 * np.log10(np.sqrt(np.mean(st ** 2))), "peak dBFS", 20 * np.log10(np.max(np.abs(st))), "sec", len(st) / SR)
