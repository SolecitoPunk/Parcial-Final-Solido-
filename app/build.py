"""Genera un único HTML autocontenido a partir de index.html.

Incrusta la hoja de estilos y todos los <script src> en el propio archivo,
para poder abrirlo, enviarlo o copiarlo sin la carpeta css/ ni js/.

Uso:  python3 build.py   ->  escribe Bloch_EstadoSolido.html junto a este script.
"""
import pathlib
import re

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / "Bloch_EstadoSolido.html"


def read(rel):
    return (HERE / rel).read_text(encoding="utf-8")


def main():
    html = read("index.html")

    def css(m):
        return "<style>\n" + read(m.group(1)).replace("</style", "<\\/style") + "\n</style>"

    def js(m):
        # Evita que un "</script" dentro del código cierre la etiqueta antes de tiempo.
        code = read(m.group(1)).replace("</script", "<\\/script")
        return f"<script>\n/* {m.group(1)} */\n{code}\n</script>"

    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
    html = re.sub(r'<script src="([^"]+)"></script>', js, html)

    leftovers = re.findall(r'(?:src|href)="(?!#)[^"]+"', html)
    if leftovers:
        raise SystemExit(f"Quedaron referencias externas: {leftovers}")

    OUT.write_text(html, encoding="utf-8")
    print(f"{OUT.name}: {OUT.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
