/**
 * Build conjunto: Fundación + landing del curso dentro de build/derecho-propietario/.
 *   npm run build:todo
 * Resultado: una sola carpeta build/ para subir a dominio.com/fundacion/
 * El proyecto del curso se busca en ./curso-derecho-propietario (o en COURSE_DIR).
 */
import { execSync } from 'node:child_process';
import { cpSync, rmSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const base = process.env.BASE_PATH ?? '/fundacion';
const courseDir = resolve(process.env.COURSE_DIR ?? './curso-derecho-propietario');
if (!existsSync(courseDir)) throw new Error(`No encuentro el proyecto del curso en ${courseDir} (usa COURSE_DIR=...)`);

const run = (cmd, cwd, env = {}) => execSync(cmd, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });

console.log(`\n▸ Fundación (base ${base || '/'})`);
run('npx vite build', process.cwd(), { BASE_PATH: base });

console.log(`\n▸ Curso (base ${base}/derecho-propietario)`);
run(`"${resolve('node_modules/.bin/vite')}" build`, courseDir, { BASE_PATH: `${base}/derecho-propietario` });

const target = resolve('build/derecho-propietario');
rmSync(target, { recursive: true, force: true });
cpSync(resolve(courseDir, 'build'), target, { recursive: true });
// robots.txt y sitemap del curso no sirven dentro de una subcarpeta: el sitemap de la Fundación ya lo incluye
rmSync(resolve(target, 'robots.txt'), { force: true });

console.log(`\n✓ Listo: sube el contenido de build/ a ${base || '/'} (el curso queda en ${base}/derecho-propietario/)`);
