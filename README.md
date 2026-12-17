# Primera Pinta

Ropa formal prestada, gratis, para que estudiantes y egresados de Unimayor (Popayán) lleguen bien vestidos a su primera entrevista de trabajo.

> Proyecto en construcción. Hecho por fases, como en la carrera: requerimientos, modelo de datos, arquitectura, diseño y código.

## Cómo funciona
1. Buscas en el catálogo y escoges hasta 4 prendas.
2. Dices cuándo es tu entrevista y apartas tu pinta.
3. La recoges antes de la entrevista y la devuelves después.
4. El ropero revisa las donaciones, entrega las pintas y recibe las devoluciones.

## Tecnología
| Parte | Herramientas |
|---|---|
| Web | Next.js, TypeScript, Tailwind |
| API | NestJS, TypeScript |
| Datos | PostgreSQL en Supabase, Prisma |
| Calidad | Vitest y GitHub Actions |

## Estructura
```
web/        aplicación web (Next.js)
api/        API (NestJS) y esquema de datos (api/prisma)
.github/    integración continua
```

## Correr en local
```bash
npm run install:all
cp .env.example api/.env        # y llena los valores
cd api && npx prisma migrate dev && cd ..
npm run dev:api                 # API en http://localhost:4000
npm run dev:web                 # web en http://localhost:3000
```

Hecho por [Karen Osorio](https://github.com/KarenOsorio14).
