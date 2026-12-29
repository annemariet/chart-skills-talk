import { execSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';

const ZIP = 'chart-skills-talk-slides.zip';
const BASE = '/talks/chart-skills-talk/';

if (existsSync(ZIP)) {
  rmSync(ZIP);
}

execSync(`npx slidev build --base ${BASE} --out dist`, { stdio: 'inherit' });
execSync(`cd dist && zip -r ../${ZIP} .`, { stdio: 'inherit', shell: true });