# Instrucciones para Claude

- Al terminar cada cambio en la web: commit, push, abrir el PR contra `main` y fusionarlo (merge) sin pedir confirmación al propietario. Después comprobar que el despliegue de GitHub Pages (`.github/workflows/pages.yml`) se ha ejecutado; si no, lanzarlo con `workflow_dispatch`.
- Repositorio: `magrocm/ai-company`. Web publicada: https://magrocm.github.io/ai-company/
- La web es estática en `site/`. Probar en móvil (390 px) y escritorio antes de publicar.
- La web tiene versión en inglés en `site/en/`, generada desde la española: tras cualquier cambio en `site/index.html` o `site/js/*.js`, ejecutar `python3 tools/i18n/i18n.py build`. Si lista textos sin traducir, añadirlos a `tools/i18n/en.json` y volver a ejecutarlo. No editar `site/en/` a mano.
- Para generar el HTML descargable (un solo archivo, ES/EN, sin conexión): `python3 tools/i18n/i18n.py build && python3 tools/offline/build.py` → `descargas/madrid-territorio-waiq.html` (no se sube al repositorio).
