# Academia Teseracto · Química
Portal estático y acumulativo de Química. Primer módulo: Combo MAER Global 1.ª evaluación, 2.º Bachillerato, v2.0 Cero absoluto.

## Publicación
Subir el contenido de esta carpeta al repositorio público `academia-teseracto/quimica`, activar Pages desde la rama principal, raíz. No necesita dependencias ni compilación.

## Aprendizaje desde cero
- 23 microtutorías de fundamentos (99 pasos); 56 tutorías y 238 pasos en total.
- Diagnóstico de bases, glosario y cuatro rutas de aprendizaje.
- Enlaces a conceptos previos con retorno al paso de origen.
- Corrección inmediata y reintento de preguntas.

## Arquitectura
- `index.html`: catálogo acumulativo.
- `assets/`: estilo y logo compartidos.
- `combos/global-2bach/`: tutoría, ejercicios, práctica, revisión y cuatro PDFs de alumnado.
- `?codigo=Q-CER-01`: acceso directo persistente; se conservan las claves anteriores.
- Progreso local y exportación/importación JSON, sin servicios externos.

Los materiales privados del docente están fuera de esta carpeta y no deben publicarse.
Añadir nuevos módulos en carpetas separadas dentro de `combos`; no cambiar las claves antiguas.
