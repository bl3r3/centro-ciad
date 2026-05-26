# CIAD Full Stack

MVP de plataforma educativa tipo Codewars para niños y adolescentes que aprenden programación full stack. Incluye ruta guiada de 6 meses, editor de código, tests visibles/ocultos, roles y dashboard administrativo.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- NextAuth con credenciales
- Prisma + SQLite en desarrollo local
- Runner local o externo compatible con Judge0 para Python y JavaScript
- CodeMirror con resaltado para Python y JavaScript

## Configuración local

1. Copia variables de entorno:

```bash
cp .env.example .env
```

2. Para desarrollo local, usa SQLite:

```env
DATABASE_URL="file:./dev.db"
```

3. Genera Prisma, migra y carga datos iniciales:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

4. Inicia desarrollo:

```bash
npm run dev
```

Credenciales seed:

- Administrador: `admin@ciad.local` / `Python123!`
- Profesor: `profesor@ciad.local` / `Teacher123!`

## Programa inicial

El seed publica cuatro programas:

- Full Stack JavaScript, React, Python y base de datos: 6 meses, 48 ejercicios.
- Frontend con JavaScript y React: 4 meses, 16 ejercicios.
- Backend con JavaScript: 4 meses, 16 ejercicios.
- Ingles basico para conversar: 4 semanas, teoria y quizzes de vocabulario, verbo to be, pasado y futuro.

Los programas están diseñados para niños y adolescentes, con ejercicios cortos, progresivos y tests visibles/ocultos.

## Runner de código

Define `JUDGE0_ENDPOINT` para activar ejecución remota. Si no está configurado, la app ejecuta los tests localmente con `python3` para ejercicios Python y con el binario actual de Node.js para ejercicios JavaScript.

Todo intento pasa por `src/lib/code-runner.ts`. En producción se recomienda usar Judge0 u otro runner aislado; el modo local existe para desarrollo.

## Producción

Para desplegar en Vercel con PostgreSQL, cambia el datasource de Prisma a `postgresql`, actualiza `DATABASE_URL` con la conexión gestionada y ejecuta una migración nueva para ese entorno.

## Rutas principales

- `/` inicio
- `/login` acceso
- `/register` registro con código de invitación
- `/student` curso y progreso
- `/student/exercises/[slug]` editor y tests
- `/admin` dashboard administrativo

## Verificación

```bash
npm run lint
npm run build
```
