import {copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';

const katex = 'node_modules/katex';
const font = 'node_modules/@fontsource/vazirmatn';
mkdirSync('docs/fonts', {recursive:true});
mkdirSync('docs/files', {recursive:true});
function copy(source, destination=source) {
  copyFileSync(source, 'docs/' + destination);
}
for (const file of ['digits.js','math.css','LICENSE']) copy(file);
for (const file of ['katex.min.js','katex.min.css']) copy(katex+'/dist/'+file,file);
for (const file of readdirSync(katex+'/dist/fonts')) {
  if(file.endsWith('.woff2')) copy(katex+'/dist/fonts/'+file,'fonts/'+file);
}
copy(font+'/arabic-400.css','arabic-400.css');
for(const ext of ['woff2','woff']) {
  const file='files/vazirmatn-arabic-400-normal.'+ext;
  copy(font+'/'+file,file);
}
copy(katex+'/LICENSE','katex-license.txt');
copy(font+'/LICENSE','vazirmatn-license.txt');
writeFileSync('docs/index.html',readFileSync('demo.html','utf8')
  .replaceAll(katex+'/dist/','').replaceAll(font+'/',''));
