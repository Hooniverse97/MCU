// 사용법: node deploy.js ["커밋 메시지"]
// 둠스데이 도감을 빌드하고 Hooniverse97/MCU 저장소(main)에 올립니다. 푸시하면 GitHub Pages가 자동 재배포됩니다.
const { execSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const root = __dirname;
const REPO = 'https://github.com/Hooniverse97/MCU';
const msg = process.argv[2] || 'Update Avengers: Doomsday encyclopedia';
const sh = (c, cwd) => execSync(c, { cwd, stdio: 'inherit' });

sh('node build-doomsday.js', root);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mcu-'));
try {
  sh(`git clone -q ${REPO} "${tmp}"`);
  const files = ['avengers-doomsday-encyclopedia.html', 'doomsday-template.html', 'build-doomsday.js', 'serve.js', 'agent-office.html', 'status.js', 'deploy.js',
    'data/lore.js', 'data/characters.js', 'data/relations.js', 'data/checklist.js'];
  for (const f of files) {
    fs.mkdirSync(path.dirname(path.join(tmp, f)), { recursive: true });
    fs.copyFileSync(path.join(root, f), path.join(tmp, f));
  }
  fs.copyFileSync(path.join(root, 'avengers-doomsday-encyclopedia.html'), path.join(tmp, 'index.html'));
  sh('git add -A', tmp);
  const changed = execSync('git status --porcelain', { cwd: tmp }).toString().trim();
  if (!changed) { console.log('변경 사항 없음 — 이미 최신이에요.'); }
  else {
    sh(`git commit -q -m "${msg.replace(/"/g, '')}"`, tmp);
    sh('git push', tmp);
    console.log('\n배포 완료 → https://hooniverse97.github.io/MCU/ (반영까지 1~2분)');
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
