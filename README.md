# Academia Teseracto · Química
Portal estático y acumulativo de Química. Primer módulo: Combo MAER Global 1.ª evaluación, 2.º Bachillerato.

## Publicación
Subir el contenido de esta carpeta al repositorio público `academia-teseracto/quimica`, activar Pages desde la rama principal, raíz. No necesita dependencias ni compilación.

## Arquitectura
- `index.html`: catálogo acumulativo.
- `assets/`: estilo y logo compartidos.
- `combos/global-2bach/`: tutoría, ejercicios, práctica, revisión, PDFs para alumnado.
- `?codigo=Q-PIL-01`: acceso directo persistente, normalización tolerante sin guiones.
- El progreso usa localStorage y exportación/importación JSON, sin servicios externos.

Añadir nuevos módulos en carpetas separadas dentro de `combos`; no cambiar claves antiguas.
