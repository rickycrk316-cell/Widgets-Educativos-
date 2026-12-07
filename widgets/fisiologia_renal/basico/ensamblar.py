#!/usr/bin/env python3
"""Ensambla «Fisiología renal desde cero» en un HTML autocontenido.

Uso: python3 ensamblar.py
Lee src/ (estilos.css, leccion.html, app.js, tema.js) y escribe
Fisiologia_renal_desde_cero.html en esta carpeta. Verifica el resultado y
sale con código 1 si hay errores. Solo biblioteca estándar.
"""
import os
import re
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(AQUI, "src")
SALIDA = os.path.join(AQUI, "Fisiologia_renal_desde_cero.html")

TITULO = "Fisiología renal desde cero"

BUSQUEDA = ("Curso interactivo de fisiología renal para la primera clase, en 8 lecciones cortas: para qué sirve el riñón, "
            "la nefrona, el camino de la sangre, los tres pasos de la orina (filtración, reabsorción y secreción), "
            "la presión de filtración, las arteriolas aferente y eferente, la autorregulación y el sistema "
            "renina-angiotensina-aldosterona. Cada lección tiene una interacción y una comprobación con explicación, "
            "más resumen final, glosario y fuentes.")


def leer(nombre):
    with open(os.path.join(SRC, nombre), encoding="utf-8") as f:
        return f.read()


def ensamblar():
    estilos = leer("estilos.css")
    cuerpo = leer("leccion.html")
    app = leer("app.js")
    tema = leer("tema.js")
    return (
        '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        f"<title>{TITULO}</title>"
        f'<meta name="claude:search" content="{BUSQUEDA}">'
        f"<style>{estilos}</style><script>{tema}</script></head><body>{cuerpo}"
        f"<script>{app}</script>"
        "</body></html>"
    )


# Recursos remotos: solo cuentan en contextos de carga (src=, href=, url()).
RE_REMOTO = re.compile(
    r"""(?:\bsrc\s*=\s*|\bhref\s*=\s*|url\(\s*)['"]?\s*https?://""", re.IGNORECASE
)

PROHIBIDOS = [
    ("localStorage", "localStorage"),
    ("position:fixed", "position:fixed"),
    ("position: fixed", "position: fixed"),
    ("[VERIFICAR", "[VERIFICAR"),
    ("Fuente por verificar", "Fuente por verificar"),
]


def verificar(html):
    errores = []
    if RE_REMOTO.search(html):
        errores.append("recurso remoto en src/href/url(): http:// o https://")
    for patron, etiqueta in PROHIBIDOS:
        if patron.lower() in html.lower():
            errores.append(f"contiene «{etiqueta}»")
    return errores


def main():
    html = ensamblar()
    with open(SALIDA, "w", encoding="utf-8") as f:
        f.write(html)
    kb = len(html.encode("utf-8")) / 1024
    print(f"Escrito: {SALIDA}")
    print(f"Tamaño: {kb:.1f} KB ({len(html.encode('utf-8'))} bytes)")
    errores = verificar(html)
    for nombre in ("app.js", "tema.js"):
        if "</script" in leer(nombre).lower():
            errores.append(f"{nombre} contiene «</script» (rompería el script inline)")
    if errores:
        for e in errores:
            print(f"ERROR: {e}")
        print("RESULTADO: FALLO")
        return 1
    print("RESULTADO: OK")
    return 0


if __name__ == "__main__":
    sys.exit(main())
