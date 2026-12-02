"""Звуки терминала Зоны-19 — единый комплект под фон ambience.mp3.
Правила: ни одного музыкального тона; только шум, механика и электричество (50 Гц);
всё через то же бетонное эхо, что и фон; тёмный диапазон; лёгкое насыщение «как на плёнке».
Выход: sfx/<имя>.wav (стерео 44.1 кГц)."""
import os
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
rng = np.random.default_rng(1939)
OUT = os.path.join(os.path.dirname(__file__), "..", "scp-terminal", "sfx")
os.makedirs(OUT, exist_ok=True)
TAU = 2 * np.pi


def tt(d): return np.arange(int(d * SR)) / SR
def noise(n): return rng.uniform(-1, 1, n)
def sos(kind, f, o=2): return signal.butter(o, f, btype=kind, fs=SR, output="sos")
def lp(x, f, o=2): return signal.sosfilt(sos("low", f, o), x)
def hp(x, f, o=2): return signal.sosfilt(sos("high", f, o), x)
def bp(x, a, b, o=2): return signal.sosfilt(sos("band", [a, b], o), x)
def ex(t, tau): return np.exp(-np.clip(t, 0, None) / tau) * (t >= 0)
def sat(x, d=2.0): return np.tanh(d * x) / np.tanh(d)
def pk(x): return x / (np.max(np.abs(x)) + 1e-12)


def place(buf, at, x):
    s = int(at * SR); e = min(len(buf), s + len(x)); buf[s:e] += x[: e - s]


def ir(rt60, length, seed, dark=3500):
    r = np.random.default_rng(seed); n = int(length * SR); t = np.arange(n) / SR
    h = r.standard_normal(n) * np.exp(-6.9 * t / rt60)
    h = lp(h, dark)
    h[: int(.01 * SR)] *= np.linspace(0, 1, int(.01 * SR))
    return h / np.sqrt(np.sum(h ** 2))


# пост охраны (тесная бетонная комната) + дальний бетонный коридор — как в фоне
BOOTH = (ir(.35, .6, 11, 4000), ir(.35, .6, 12, 4000))
HALL = (ir(1.9, 2.6, 1), ir(1.9, 2.6, 2))


def space(x, booth=.25, hall=.06, tail=0.0):
    x = np.concatenate([x, np.zeros(int((.6 + tail) * SR))])
    out = []
    for c in (0, 1):
        y = x * (1 if c == 0 else .97)
        y = y + booth * signal.fftconvolve(x, BOOTH[c])[: len(x)] * 3
        y = y + hall * signal.fftconvolve(x, HALL[c])[: len(x)] * 3
        out.append(lp(y, 7000))
    st = np.stack(out, 1)
    # срезаем тишину в хвосте
    mag = np.max(np.abs(st), 1); last = np.nonzero(mag > 1e-3 * mag.max())[0]
    st = st[: (last[-1] + 1 if len(last) else len(st))]
    fade = min(len(st), int(.05 * SR)); st[-fade:] *= np.linspace(1, 0, fade)[:, None]
    return st


def save(name, st, peak_db):
    st = st / (np.max(np.abs(st)) + 1e-12) * 10 ** (peak_db / 20)
    wavfile.write(os.path.join(OUT, name + ".wav"), SR, (st * 32767).astype(np.int16))


# ───────── кирпичики ─────────
def thud(d, cut, tau, at=0.0):
    t = tt(d); x = lp(noise(len(t)), cut, 3) * ex(t - at, tau) * (t >= at)
    return x


def tick(d, lo, hi, tau, at=0.0):
    t = tt(d); return bp(noise(len(t)), lo, hi) * ex(t - at, tau)


def relay(d=.12):
    """Реле: щелчок якоря, удар, дребезг контакта."""
    t = tt(d)
    x = lp(noise(len(t)), 2200) * ex(t, .0018) * 1.0
    x += pk(thud(d, 180, .012, .002)) * .9
    x += lp(noise(len(t)), 1800) * ex(t - .009, .0012) * .45
    return sat(x, 1.6)


def mains(d, harsh=6.0, cut=900):
    """Электромагнитный зуммер 50 Гц — грязный, без мелодии."""
    t = tt(d); y = np.sin(TAU * 50 * t) + .6 * np.sin(TAU * 100 * t + .7) + .25 * noise(len(t))
    return lp(sat(y, harsh), cut, 3)


# ───────── 1. клавиатура: тяжёлый пластик терминала ─────────
for i in range(6):
    d = .14; t = tt(d)
    click = bp(noise(len(t)), 700 + 120 * i, 2300 + 180 * i) * ex(t, .0014) * .8
    body = pk(thud(d, 200 + 18 * i, .013, .006 + .0008 * i)) * .85
    rattle = bp(noise(len(t)), 900, 2000) * ex(t - .013, .003) * .12
    save(f"key{i}", space(sat(click + body + rattle, 1.4), .22, .04), -14)
for i in range(3):
    d = .08; t = tt(d)
    x = bp(noise(len(t)), 600 + 150 * i, 1900) * ex(t, .0012) * .6 + pk(thud(d, 260, .006, .001)) * .25
    save(f"up{i}", space(x, .2, .03), -24)
for name, cut, tau in (("space", 140, .024), ("enter", 160, .022)):
    d = .2; t = tt(d)
    x = bp(noise(len(t)), 500, 1800) * ex(t, .0016) * .6 + pk(thud(d, cut, tau, .008)) * 1.0
    x += lp(noise(len(t)), 1500) * (ex(t - .02, .003) + .6 * ex(t - .028, .002)) * .22  # стабилизатор
    if name == "enter":
        x += lp(noise(len(t)), 900) * ex(t - .04, .004) * .3                              # защёлка
    save(name, space(sat(x, 1.5), .24, .05), -12)

# ───────── 2. кинескоп при выводе текста (петля 1 с) ─────────
d = 1.0; t = tt(d)
hum = lp(sat(np.sin(TAU * 50 * t) + .4 * np.sin(TAU * 150 * t), 3), 500) * .5
stat = hp(noise(len(t)), 2500) * (np.abs(noise(len(t))) ** 6) * 1.4          # редкие искры статики
scan = bp(noise(len(t)), 300, 1200) * (.5 + .5 * np.sin(TAU * 50 * t)) * .25  # «сканирование» строк
x = hum + stat + scan
xf = int(.05 * SR); x[:xf] = x[:xf] * np.linspace(0, 1, xf) + x[-xf:] * np.linspace(1, 0, xf); x = x[:-xf]
st = np.stack([lp(x, 6000), lp(x, 6000)], 1)
save("print", st, -20)

# ───────── 3. вымаранный текст: испорченная статика ─────────
for i in range(3):
    d = .22; t = tt(d); n = noise(len(t))
    gate = (rng.uniform(0, 1, len(t) // 300 + 1) > .45).repeat(300)[: len(t)]
    crush = np.round(n * 6) / 6
    x = bp(crush, 900, 5000) * gate * ex(t, .08)
    save(f"redact{i}", space(sat(x, 2.5), .15, .02), -18)

# ───────── 4. жёсткий диск: шпиндель и головка ─────────
d = 1.4; t = tt(d)
x = lp(noise(len(t)), 110, 3) * 3 * np.minimum(1, t / .15) * np.minimum(1, (d - t) / .2)
for at in np.sort(rng.uniform(.05, 1.25, 13)):
    x += pk(tick(d, 250, 1100, .004, at)) * rng.uniform(.35, .7)
save("hdd", space(x, .2, .03), -16)

# ───────── 5. реле, замок, зуммер ─────────
save("relay", space(relay(), .25, .06), -12)

d = 1.4; t = tt(d); x = np.zeros(len(t))
place(x, 0, relay())
place(x, .08, pk(thud(.6, 120, .05)) * 1.0 + lp(noise(int(.6 * SR)), 2500) * ex(tt(.6), .004) * .5)   # соленоид
place(x, .16, hp(noise(int(1.1 * SR)), 1500) * ex(tt(1.1), .35) * .18)                                  # пневматика
save("granted", space(sat(x, 1.6), .22, .14, .8), -9)

d = 1.1; t = tt(d); x = np.zeros(len(t))
place(x, 0, relay() * .7)
for at in (.04, .52):
    b = mains(.36) * np.minimum(1, tt(.36) / .01) * np.minimum(1, (.36 - tt(.36)) / .02)
    place(x, at, b * .8)
save("denied", space(x, .22, .1, .5), -10)

d = .35; x = np.zeros(int(d * SR))
place(x, 0, relay() * .8)
place(x, .03, mains(.12, 4, 700) * np.minimum(1, (.12 - tt(.12)) / .02) * .4)
save("error", space(x, .22, .06), -15)

# ───────── 6. включение: удар кинескопа, размагничивание, высокое напряжение ─────────
d = 2.2; t = tt(d); x = np.zeros(len(t))
place(x, 0, pk(thud(.5, 90, .07)) * 1.0 + lp(noise(int(.5 * SR)), 3000) * ex(tt(.5), .004) * .5)
deg = sat(np.sin(TAU * 50 * tt(1.3)) * np.sign(np.sin(TAU * 100 * tt(1.3))), 2) * ex(tt(1.3), .38) * np.minimum(1, tt(1.3) / .02)
place(x, .06, lp(deg, 800) * .55)
hv = hp(noise(int(1.2 * SR)), 3000) * (np.abs(noise(int(1.2 * SR))) ** 8) * np.linspace(.2, 1, int(1.2 * SR)) * ex(tt(1.2) - .9, .25)
place(x, .4, hv * 1.2)
place(x, 1.75, relay() * .6)
save("boot", space(sat(x, 1.4), .22, .08, .5), -8)

# ───────── 7. вход: линия связи (щелчок, треск, щелчок) ─────────
d = 1.6; t = tt(d); x = np.zeros(len(t))
place(x, 0, relay() * .7)
n = int(1.25 * SR); tl = tt(1.25)
line = bp(noise(n), 300, 2600) * (.25 + .75 * (np.abs(noise(n)) ** 10)) * np.minimum(1, tl / .05) * np.minimum(1, (1.25 - tl) / .15)
line *= .6 + .4 * lp(noise(n), 6) * 8
place(x, .08, line * .7)
place(x, 1.4, relay() * .6)
save("line", space(sat(x, 1.8), .2, .05), -14)

# ───────── 8. очистка экрана: разряд кинескопа ─────────
d = .4; t = tt(d)
x = hp(noise(len(t)), 1200) * ex(t, .03) * .7 + pk(thud(d, 120, .03, .004)) * .5
save("clear", space(sat(x, 2), .2, .05), -14)

# ───────── 9. тревога: клаксон комплекса вдалеке ─────────
d = 8.0; t = tt(d)
k = signal.sawtooth(TAU * 178 * t) + .8 * signal.sawtooth(TAU * 181.5 * t) + .3 * noise(len(t))
k = lp(sat(k, 3), 1100, 3)
gate = ((t % 1.5) < .95).astype(float)
gate = lp(gate, 30)
k *= gate * np.minimum(1, t / .3) * np.minimum(1, (d - t) / 1.0)
save("alarm", space(k, .05, .55, 1.5), -9)

# ───────── 10. провал: якоря Скрэнтона теряют стабильность ─────────
d = 3.5; t = tt(d)
f = 73 + 9 * lp(noise(len(t)), 4) * 25 - 30 * (t / d) ** 2         # гул якорей «плывёт» и падает
sra = np.sin(np.cumsum(TAU * f / SR)) * (1 - t / d) ** 1.2
sub = np.sin(np.cumsum(TAU * (48 - 26 * t / d) / SR)) * ex(t, 1.3)
rum = lp(noise(len(t)), 90, 3) * 6 * ex(t, .9)
save("drop", space(sat(sra * .6 + sub + rum * .5, 1.5), .1, .3, 1.0), -7)

# ───────── 11. вмешательство «неизвестного процесса»: цифровое повреждение ─────────
d = 1.1; t = tt(d); n = noise(len(t))
hold = np.repeat(n[::40], 40)[: len(t)]                                # понижение частоты дискретизации
crush = np.round(hold * 4) / 4
gate = (rng.uniform(0, 1, len(t) // 900 + 1) > .4).repeat(900)[: len(t)]
x = bp(crush, 200, 4500) * gate * ex(t, .6) + mains(d, 8, 600) * gate[::-1] * .4 * ex(t, .5)
save("glitch", space(sat(x, 3), .15, .12, .4), -10)

print("ok", sorted(os.listdir(OUT)))
