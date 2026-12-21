import {mkdir, writeFile} from 'node:fs/promises';

const api = 'https://github-readme-stats.vercel.app/api';
const sources = [
  api + '?username=cry5tallize&locale=cn&show_icons=true&include_all_commits=true&theme=github_dark&hide_border=true&rank_icon=github&custom_title=开发统计',
  api + '/top-langs/?username=cry5tallize&locale=cn&layout=compact&langs_count=8&theme=github_dark&hide_border=true&custom_title=仓库语言分布',
  'https://streak-stats.demolab.com/?user=cry5tallize&locale=zh_Hans&theme=github-dark-blue&hide_border=true'
];

// Only copy validated data, never third-party SVG markup.
async function read(url) {
  const res = await fetch(url, {signal: AbortSignal.timeout(30000)});
  const svg = (await res.text()).trim();
  if (!res.ok || !svg.startsWith('<svg') || !svg.endsWith('</svg>') ||
      /something went wrong|could not fetch|rate limit|try again later/i.test(svg))
    throw Error('统计服务返回异常：' + url);
  return svg;
}

const [stats, langs, streak] = await Promise.all(sources.map(read));
const counts = ['commits','stars','prs','issues','contribs'].map(key => {
  const value = stats.match(new RegExp('data-testid="' + key + '"[^>]*>\\s*([0-9][0-9,.]*[kKmM]?)\\s*</text>'));
  if (!value) throw Error('缺少统计值：' + key);
  return value[1];
});
const languages = [...langs.matchAll(/data-testid="lang-name"[^>]*>\s*([^<>]+?)\s+([\d.]+)%\s*<\/text>/g)]
  .map(([,name,n]) => [name.replaceAll('&','&amp;'), Number(n)]);
const total = languages.reduce((sum,[,n]) => sum+n,0);
if (languages.length > 8 || !(Math.abs(total-100)<0.1) || languages.some(([,n])=>n>100))
  throw Error('语言分布数据不完整');
const days = [...streak.matchAll(/<text\b[^>]*>\s*([\d,]+)\s*<\/text>/g)].map(m=>m[1]);
if (days.length!==3 || !streak.includes('最长连续贡献')) throw Error('贡献记录不完整');

function render(dark) {
  const [bg,fg,muted,accent,line] = dark
    ? ['#101e2e','#eff8ff','#b1c6d9','#67e5d6','#294157']
    : ['#f1f7fb','#102943','#48627a','#006e79','#d5e5ee'];
  const text = (x,y,v,size=15,color=fg,weight=400,anchor='start') =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${v}</text>`;
  const box = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Segoe UI,Microsoft YaHei,sans-serif">
<rect width="100%" height="100%" rx="14" fill="${bg}"/>
${body.join('\n')}
</svg>\n`;
  const overview = [text(24,34,'开发统计',18,accent,700)];
  ['累计提交','获得星标','拉取请求','提出议题','过去一年参与的项目'].forEach((label,i)=>{
    overview.push(text(24,70+i*32,label,15,muted),text(356,70+i*32,counts[i],18,fg,600,'end'));
  });
  const distribution = [text(24,34,'仓库语言分布',18,accent,700)];
  languages.forEach(([name,n],i)=>{
    const y=61+i*21;
    distribution.push(text(24,y,name,14),`<rect x="150" y="${y-9}" width="138" height="7" rx="3.5" fill="${line}"/><rect x="150" y="${y-9}" width="${138*n/100}" height="7" rx="3.5" fill="${accent}"/>`,text(356,y,n.toFixed(2)+'%',14,muted,400,'end'));
  });
  const run = [];
  ['累计贡献','当前连续天数','最长连续天数'].forEach((label,i)=>{
    const x=128+i*256;
    run.push(text(x,46,days[i],32,i===1?accent:fg,700,'middle'),text(x,78,label,19,muted,400,'middle'));
  });
  return {overview:box(380,242,overview),languages:box(380,242,distribution),streak:box(768,102,run)};
}

await mkdir('stats',{recursive:true});
for (const dark of [false,true]) {
  for (const [name,svg] of Object.entries(render(dark)))
    await writeFile('stats/'+name+(dark?'-dark':'')+'.svg',svg);
}
