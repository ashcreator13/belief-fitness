/* Vercel build step — generates secrets.js from env vars so the real
   passwords never touch the git repo. Set PW_RECOMP / PW_ATHLETIC in
   Vercel → Project → Settings → Environment Variables. */
const fs = require('fs');

const recomp = process.env.PW_RECOMP || '';
const athletic = process.env.PW_ATHLETIC || '';

if (!recomp || !athletic) {
  console.warn('[build.js] PW_RECOMP / PW_ATHLETIC not set — program gates will reject everyone.');
}

fs.writeFileSync(
  'secrets.js',
  `window.PROGRAM_PASSWORDS=${JSON.stringify({ recomp, athletic })};\n`
);
console.log('[build.js] wrote secrets.js');
