"""Monta os arquivos de assets/cena a partir das imagens geradas pelo Blender.

Requer `pip install pillow numpy`.
Uso: python recortar.py <pasta com f-<periodo>-<camada>.png e nuvem-3.png> <assets/cena>
As medidas de ENCAIXES são as mesmas de src/components/cenas.ts.
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

origem, destino = Path(sys.argv[1]), Path(sys.argv[2])
destino.mkdir(parents=True, exist_ok=True)
ESCALA = 3
LUZES = [(147, 230, 96, 110), (70, 222, 78, 86), (170, 203, 68, 74), (188, 198, 58, 64)]
CENTROS = [(195, 277.6), (108.6, 259.9), (204.5, 237), (217.6, 227.4)]
CASA = (184, 140, 140, 130)
CEUS = {
    "manha": [(0, "#6FB4F2"), (0.42, "#A9D5F7"), (0.72, "#FBE6C6"), (1, "#FFE3B8")],
    "tarde": [(0, "#0F3DB4"), (0.64, "#2860D4"), (0.84, "#86B4F3"), (1, "#B9D6FA")],
    "noite": [(0, "#0A0F3A"), (0.45, "#18235F"), (0.8, "#34479B"), (1, "#40539F")],
}


def rgb(h):
    return np.array([int(h[i : i + 2], 16) for i in (1, 3, 5)], float)


def suave(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def salvar(imagem, nome, qualidade=86):
    imagem.save(destino / f"{nome}.webp", quality=qualidade, alpha_quality=92, method=6)


def grade(l, a):
    y, x = np.mgrid[0 : a * ESCALA, 0 : l * ESCALA] / ESCALA
    return x, y


def brilho(base, x, y, cx, cy, raio, cor, forca):
    d = np.hypot(x - cx, y - cy) / raio
    m = (forca * np.exp(-((d * 1.9) ** 2)))[..., None]
    return base * (1 - m) + rgb(cor) * m


def ceu(periodo):
    x, y = grade(390, 432)
    paradas = CEUS[periodo]
    t = np.clip(y / 300, 0, 1)
    base = np.stack(
        [np.interp(t, [p for p, _ in paradas], [rgb(c)[i] for _, c in paradas]) for i in range(3)],
        -1,
    )
    if periodo == "manha":
        base = brilho(base, x, y, 322, 190, 200, "#FFD79A", 0.85)
        base = brilho(base, x, y, 322, 190, 62, "#FFF3CF", 0.95)
        m = (1 - suave(17, 19, np.hypot(x - 322, y - 190)))[..., None]
        base = base * (1 - m) + rgb("#FFFBEA") * m
    if periodo == "noite":
        base = brilho(base, x, y, 326, 138, 110, "#8E9BE0", 0.55)
        d = np.hypot(x - 326, y - 138)
        m = (1 - suave(20, 21.4, d))[..., None]
        sombra = np.clip(1 - 0.16 * suave(-6, 26, (x - 326) + (y - 138)), 0, 1)[..., None]
        base = base * (1 - m) + rgb("#FFF3D2") * sombra * m
    ruido = np.random.default_rng(1).normal(0, 1.1, base.shape[:2])[..., None]
    salvar(Image.fromarray(np.clip(base + ruido, 0, 255).astype("uint8")), f"{periodo}-ceu", 90)


def recorte(img, caixa):
    l, t, w, h = caixa
    return np.asarray(img.crop([v * ESCALA for v in (l, t, l + w, t + h)]).convert("RGBA"), float)


def luz(aceso, periodo, i):
    caixa = LUZES[i]
    l, t, w, h = caixa
    dados = recorte(aceso, caixa)
    x, y = grade(w, h)
    cx, cy = CENTROS[i][0] - l, CENTROS[i][1] - t
    forca = 0.62 if periodo == "noite" else 0.5
    cor = brilho(dados[..., :3], x, y, cx, cy, h * 0.42, "#FFC24D", forca)
    cor = brilho(cor, x, y, cx, cy, h * 0.1, "#FFF6D8", 0.9)
    d = np.hypot((x - w / 2) / (w / 2), (y - h / 2) / (h / 2))
    alfa = dados[..., 3] * (1 - suave(0.5, 0.98, d))
    salvar(Image.fromarray(np.dstack([cor, alfa]).clip(0, 255).astype("uint8")), f"{periodo}-luz-{i}")


def casa(aceso, periodo):
    dados = recorte(aceso, CASA)
    x, y = grade(CASA[2], CASA[3])
    borda = np.minimum.reduce([x, y, CASA[2] - x, CASA[3] - y])
    dados[..., 3] *= suave(0, 16, borda)
    salvar(Image.fromarray(dados.astype("uint8")), f"{periodo}-casa")


for periodo in CEUS:
    ceu(periodo)
    salvar(Image.open(origem / f"f-{periodo}-fundo.png"), f"{periodo}-fundo", 82)
    salvar(Image.open(origem / f"f-{periodo}-meio.png"), f"{periodo}-meio", 84)
    aceso = Image.open(origem / f"f-{periodo}-aceso.png")
    casa(aceso, periodo)
    for i in range(len(LUZES)):
        luz(aceso, periodo, i)

nuvem = Image.open(origem / "nuvem-3.png").convert("RGBA")
nuvem = nuvem.crop(nuvem.getbbox())
folha = Image.new("RGBA", (480, 192), (255, 255, 255, 0))
nuvem.thumbnail((456, 176))
folha.paste(nuvem, ((480 - nuvem.width) // 2, 192 - nuvem.height - 8))
dados = np.asarray(folha.filter(ImageFilter.GaussianBlur(1.4)), float).copy()
dados[..., :3] = 255 - (255 - dados[..., :3]) * 0.8
salvar(Image.fromarray(dados.clip(0, 255).astype("uint8")), "nuvem")

x, y = grade(32, 32)
alfa = 255 * np.exp(-((np.hypot(x - 16, y - 16) / 7.5) ** 2)) * (1 - suave(13, 16, np.hypot(x - 16, y - 16)))
salvar(Image.fromarray(np.dstack([np.full((*x.shape, 3), 250.0), alfa]).astype("uint8")), "fumaca")
