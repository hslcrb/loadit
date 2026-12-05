import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
export function generate(source){
 const blocks=source.trim().split(/\r?\n(?=## E\d{2}\s*$)/m);
 if(!/^# [^\n]+\s*$/.test(blocks.shift()??"")||!blocks.length)throw Error("Invalid source title or missing sections");
 const ids=new Set(),rows=[];
 for(const block of blocks){
  const lines=block.trim().split(/\r?\n/);const id=/^## (E\d{2})$/.exec(lines.shift()??"")?.[1];
  if(!id||ids.has(id)||lines.length!==6)throw Error("Invalid or duplicate section");
  ids.add(id);const locales={};
  for(const lang of ["ko","en","ja"]){
   const prefix="### "+lang+" | ",h=lines.shift(),body=lines.shift();
   if(!h?.startsWith(prefix)||!h.slice(prefix.length).trim()||!body?.trim()||/[<>]/.test(h+body))throw Error("Invalid locale or unsafe markup: "+id);
   locales[lang]={title:h.slice(prefix.length),body};
  }
  rows.push({id,locales});
 }
 const esc=x=>x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
 const css="*{box-sizing:border-box}body{margin:0;background:#0d1729;color:#edf3ff;font:16px/1.65 system-ui,sans-serif}main{max-width:840px;margin:auto;padding:24px}nav{display:flex;gap:16px;flex-wrap:wrap}a{color:#a8c8ff}article{background:#132139;border:1px solid #293c5c;border-radius:14px;padding:20px;margin:18px 0}h1,h2{line-height:1.25}a:focus-visible{outline:2px solid #83aeff;outline-offset:4px}p{overflow-wrap:anywhere}";
 const html="<!doctype html>\n<html lang=\"ko\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'\"><title>Loadit · integrated history</title><style>"+css+"</style><main><h1>Loadit · integrated history</h1><nav aria-label=\"Languages\">"+["ko","en","ja"].map(l=>`<a href="#${l}" lang="${l}">${l.toUpperCase()}</a>`).join("")+"</nav>"+["ko","en","ja"].map(l=>`<section lang="${l}" id="${l}"><h2>${l.toUpperCase()}</h2>`+rows.map(r=>`<article><h3>${r.id} · ${esc(r.locales[l].title)}</h3><p>${esc(r.locales[l].body)}</p></article>`).join("")+"</section>").join("")+"</main></html>\n";
 const tsx="// Generated from history.md. Do not edit.\n/** @jsx h */\nimport { h } from './jsx';\nexport const history = "+JSON.stringify(rows,null,2)+" as const;\nexport function History({lang}: {lang: 'ko'|'en'|'ja'}) { return <section lang={lang}>{history.map(row => <article><h2>{row.id} · {row.locales[lang].title}</h2><p>{row.locales[lang].body}</p></article>)}</section>; }\n";
 return {rows,html,tsx};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
const root=new URL('./',import.meta.url);
const source=readFileSync(new URL('history.md',root),'utf8');
const result=generate(source);
for(const [name,content] of [['history.generated.tsx',result.tsx],['index.html',result.html]]) {
 if(process.argv.includes('--check')) {if(readFileSync(new URL(name,root),'utf8')!==content)throw Error('Stale: '+name);}
 else writeFileSync(new URL(name,root),content,'utf8');
}
console.log('Generated '+result.rows.length+' sections in KO/EN/JA'+(process.argv.includes('--check')?' (verified)':''));

execFileSync('tsc', ['--noEmit','--strict','--jsx','react','--jsxFactory','h',fileURLToPath(new URL('history.generated.tsx',root)),fileURLToPath(new URL('jsx.ts',root))], {stdio:'inherit'});
console.log('Strict TSX check passed');
}
