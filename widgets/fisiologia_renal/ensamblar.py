#!/usr/bin/env python3
"""Ensambla el simulador de hemodinámica glomerular en un HTML autocontenido.

Uso: python3 ensamblar.py
Lee src/ (estilos.css, ui.html, modelo.js, contenido.js, referencias.js, ui.js,
interaccion.js) y escribe Hemodinamica_glomerular_simulador.html en esta carpeta.
Después verifica el resultado y sale con código 1 si hay errores.
Solo biblioteca estándar.
"""
import os
import re
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(AQUI, "src")
SALIDA = os.path.join(AQUI, "Hemodinamica_glomerular_simulador.html")

TITULO = "Hemodinámica glomerular · simulador"


def leer(nombre):
    with open(os.path.join(SRC, nombre), encoding="utf-8") as f:
        return f.read()


BUSQUEDA = ("Simulador interactivo de fisiología renal: hemodinámica glomerular con arteriolas aferente y eferente, "
            "presión de filtración de Starling y autorregulación. Se mueven deslizadores y se arrastran tarjetas de fármacos "
            "(IECA, ARA2, AINE, iSGLT2, diuréticos) y estados clínicos para ver flujo, TFG y creatinina en medidores y un "
            "diagrama animado de la nefrona. Incluye recorrido guiado, casos clínicos y perlas de examen.")


def ensamblar():
    estilos = leer("estilos.css")
    ui = leer("ui.html")
    modelo = leer("modelo.js")
    contenido = leer("contenido.js")
    referencias = leer("referencias.js")
    ui_js = leer("ui.js")
    interaccion = leer("interaccion.js")
    tema = leer("tema.js")
    return (
        '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        f"<title>{TITULO}</title>"
        f'<meta name="claude:search" content="{BUSQUEDA}">'
        f"<style>{estilos}</style><script>{tema}</script></head><body>{ui}"
        f"<script>{modelo}</script>"
        f"<script>{contenido}</script>"
        f"<script>{referencias}</script>"
        f"<script>{ui_js}</script>"
        f"<script>{interaccion}</script>"
        "</body></html>"
    )


# Recursos remotos: solo cuentan en contextos de carga (src=, href=, url()).
# El espacio de nombres SVG ('http://www.w3.org/2000/svg') no es un recurso y no se marca.
RE_REMOTO = re.compile(
    r"""(?:\bsrc\s*=\s*|\bhref\s*=\s*|url\(\s*)['"]?\s*https?://""", re.IGNORECASE
)

PROHIBIDOS = [
    ("localStorage", "localStorage"),
    ("position:fixed", "position:fixed"),
    ("position: fixed", "position: fixed"),
    ("[VERIFICAR", "[VERIFICAR"),
    ("Fuente por verificar", "Fuente por verificar"),
    ("FENa > 2", "FENa > 2"),
    ("BUN/Cr > 20", "BUN/Cr > 20"),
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
    # Cada fuente inline no debe cerrar su propio <script> antes de tiempo.
    for nombre in ("modelo.js", "contenido.js", "referencias.js", "ui.js", "interaccion.js"):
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
