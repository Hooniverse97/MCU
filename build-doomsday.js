const fs = require('fs'), path = require('path');
const root = __dirname;
let t = fs.readFileSync(path.join(root, 'doomsday-template.html'), 'utf8');
const data = ['lore', 'characters', 'relations', 'checklist']
  .map(f => fs.readFileSync(path.join(root, 'data', f + '.js'), 'utf8').replace(/<\//g, '<\\/'))
  .join('\n');
t = t.replace('<!--DATA-->', () => '<script>\n' + data + '\n</script>');
fs.writeFileSync(path.join(root, 'avengers-doomsday-encyclopedia.html'), t);
console.log('built', (t.length / 1024).toFixed(1) + 'KB');
