const apps = [
  [
    "Pornhub免费版",
    "phob1.cc",
    "13a7b.xuoycvrihh.cc",
    "26de38.axvzsccazr.cc",
    "702fc.ohlixyrmdv.cc",
    "c640.acmwtnlauug.cc",
    "7adfa0.nhjjjamxci.cc",
    "c1004.smpkhrytts.cc"
  ],
  [
    "91成人短剧",
    "p1.51tkpj.com",
    "2f059a.nwimtlbnoj.cc",
    "01aa9.huysnqlnxzh.cc",
    "c887d2.gkggviakjzg.cc",
    "85d79.puqyiinvmq.cc",
    "f8d770.cvjloieuti.cc",
    "f9fe.foweyzfmbsz.cc"
  ]
];
const mirrors = ["appfulizhongxin.github.io","appfulizhongxin.pages.dev"];
const email = 'Appfulizhongxin@gmail.com';
document.title = 'Pornhub免费版 · 91成人短剧 | 地址发布页';
document.head.querySelectorAll('meta[name="description"],meta[name="keywords"],link[rel="stylesheet"]').forEach(el => el.remove());
const css = document.createElement('style');
css.textContent = `
*{box-sizing:border-box}body{margin:0;background:#101218;color:#fafafa;font:16px/1.55 system-ui,sans-serif}#main{max-width:940px;margin:auto;padding:44px 16px}header,section,footer{padding:22px}header{padding-left:0}small{color:#ffb866;letter-spacing:2px}h1,h2{margin:6px 0 14px}h1{font-size:32px}h2{font-size:22px}article{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr));gap:16px}section,footer{background:#1c202a;border:1px solid #323847;border-radius:18px}section:nth-child(2){--accent:#ffabb5}a{color:inherit;text-decoration:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 0;border-bottom:1px solid #343947;font-size:14px;overflow-wrap:anywhere}a:after{content:'↗'}a:hover{color:var(--accent,#ffba69)}b{flex-shrink:0}span{margin-right:auto;color:#c1cadb}section a:nth-of-type(2){background:var(--accent,#ffba69);color:#15161c;padding:14px 10px;border-radius:10px;margin:10px 0}section a:nth-of-type(2) span{color:inherit}a:last-child{border:0}footer{margin-top:16px}p{color:#bcc5d6;margin:6px 0;font-size:14px}@media(max-width:450px){section,footer{padding:15px}a{font-size:13px}#main{padding:12px}}
`;
document.head.append(css);
const labels = ['永久域名','APP 最新','线路 1','线路 2','线路 3','线路 4','线路 5'];
function link(host,label){
  return '<a target="_blank" rel="noopener noreferrer" href="https://'+host+'/"><b>'+label+'</b><span>'+host+'</span></a>';
}
document.getElementById('main').innerHTML =
  '<header><small>18+　仅限成年人</small><h1>地址发布页</h1><p>请选择应用。若最新入口无法打开，可尝试下方备用线路。</p></header><article>' +
  apps.map(([name,...hosts]) => '<section><h2>'+name+'</h2>'+hosts.map((host,i)=>link(host,labels[i])).join('')+'</section>').join('') +
  '</article><footer><h2>收藏发布页</h2><p>两个发布页同步更新。也可发送邮件获取发布页地址。</p>' +
  mirrors.map((host,i)=>link(host,i?'备用发布页':'主发布页')).join('') +
  '<a href="mailto:'+email+'"><b>联系邮箱</b><span>'+email+'</span></a></footer>';
