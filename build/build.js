const fs = require('fs'), cp = require('child_process');
cp.execSync('npx tailwindcss -c tailwind.config.js -i input.css -o out.css --minify', { stdio: 'inherit' });
const css = fs.readFileSync('out.css', 'utf8');
const html = fs.readFileSync('src.html', 'utf8').replace('<!--CSS-->', () => `<style>${css}</style>`);
fs.writeFileSync('../index.html', html);
console.log('index.html', (html.length / 1024).toFixed(1) + ' KB');
