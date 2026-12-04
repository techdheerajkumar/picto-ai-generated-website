// Builds the site and publishes dist/ to the gh-pages branch, which
// GitHub Pages serves. Run with: npm run deploy
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const run = (cmd, opts = {}) => execSync(cmd, { stdio: 'inherit', ...opts });
const origin = execSync('git remote get-url origin').toString().trim();

run('npm run build');
// Tell GitHub Pages to serve files as-is (no Jekyll processing).
writeFileSync('dist/.nojekyll', '');

const inDist = { cwd: 'dist' };
run('git init -q -b gh-pages', inDist);
run('git add -A', inDist);
run('git -c user.name="deploy" -c user.email="deploy@localhost" commit -q -m "Deploy site"', inDist);
// Extra git options (e.g. an auth header) can be passed via DEPLOY_GIT_ARGS.
run(`git ${process.env.DEPLOY_GIT_ARGS || ''} push -f "${origin}" gh-pages`, inDist);

console.log('\nDeployed. GitHub Pages will update in a minute or two.');
