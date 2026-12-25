/* सभी डिज़ाइन यहीं हैं। नया डिज़ाइन = DESIGNS में नाम + CSS */
var DESIGNS={classic:"क्लासिक गोल्ड (मौजूदा)",royal:"रॉयल मरून",clean:"सफ़ेद लिस्ट",cafe:"कैफ़े क्रीम",photo:"बड़ी फ़ोटो डार्क"};
var ACCENT={classic:"#e8b04a",royal:"#d9b36c",clean:"#c62f2f",cafe:"#8a5a2b",photo:"#ff7a33"};
function applyTheme(d,c){
  if(!DESIGNS[d])d="classic";
  var own=/^#[0-9a-f]{6}$/i.test(c||"");
  if(d==="classic"&&!own)return;
  var a=own?c:ACCENT[d], light=d==="clean"||d==="cafe", n=parseInt(a.slice(1),16);
  var on=((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000>140?"#1b1205":"#fff";
  var v={royal:["#1c070b","#2c0d13","#5a2a2f","#fbf0e2","#c9a9a2"],clean:["#ffffff","#f6f6f4","#e4e2de","#1d1b19","#6b6660"],
    cafe:["#f3e9da","#fffaf2","#ddcbb0","#3a2718","#7d6852"],photo:["#000000","#161616","#2c2c2c","#ffffff","#a8a8a8"]}[d];
  var s=":root{--gold:"+a+";--gold2:color-mix(in srgb,"+a+(light?" 75%,black)":" 60%,white)")+(v?";--ink:"+v[0]+";--panel:"+v[1]+";--line:"+v[2]+";--cream:"+v[3]+";--muted:"+v[4]:"")+"}"
   +".b-gold,.tab.active,.bar .c,#fab{background:"+a+";color:"+on+"}";
  if(v)s+="nav,.bar{background:var(--ink)}.hero,.card,.offer,.sheet,.dsheet,.events,.rc,.est,.chip.active,.tags span,.seg button.on,.spinbox select,.x,#toast{background:var(--panel)}";
  if(light)s+="h1,h1 em{text-shadow:none}.band{background:var(--gold);color:"+on+"}.band b{color:inherit}";
  if(d==="royal")s+=".card{border-radius:4px;border-color:var(--gold);text-align:center}.pimg{border-radius:90px 90px 4px 4px}";
  if(d==="clean")s+=".floaters,.stage,.hint{display:none}.grid{grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:0}"
   +".card{display:grid;grid-template-columns:96px minmax(0,1fr);column-gap:12px;align-content:start;background:none;border-width:0 0 1px;border-radius:0}"
   +".card>*{grid-column:2}.card>.pimg,.card>.stage3{grid-column:1;grid-row:1/span 6;height:96px;align-self:start}";
  if(d==="cafe")s+="body{font-family:Georgia,serif}.card{border-radius:6px;padding:8px 8px 14px;box-shadow:0 8px 18px rgba(90,60,30,.16)}.pimg{border-radius:2px;height:140px}";
  if(d==="photo")s+=".grid{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}.card{padding:0 0 14px;overflow:hidden}.card>*:not(.pimg){margin-left:14px;margin-right:14px}.pimg{height:220px;border-radius:0}.stage,.hint{display:none}";
  var e=document.createElement("style");e.textContent=s;document.head.appendChild(e);
}
/* डैशबोर्ड */
function themeBox(R){
  var d=R.design||"classic";
  return '<div class="box"><label>डिज़ाइन</label><select id="dsg">'+Object.keys(DESIGNS).map(function(k){return '<option value="'+k+'"'+(k===d?" selected":"")+'>'+DESIGNS[k]+'</option>'}).join("")
   +'</select><label>मुख्य रंग</label><input type="color" id="clr" value="'+(/^#[0-9a-f]{6}$/i.test(R.color||"")?R.color:ACCENT[d]||ACCENT.classic)+'" style="height:44px">'
   +'<p><button class="g" id="clrx">डिज़ाइन का अपना रंग</button> <button class="g" id="prv">👁 प्रीव्यू</button></p></div>';
}
function themeBind(R,slug,dirty,redraw){
  var q=function(i){return document.getElementById(i)};
  q("dsg").onchange=function(){R.design=this.value;dirty();redraw()};
  q("clr").onchange=function(){R.color=this.value;dirty()};
  q("clrx").onclick=function(){R.color="";dirty();redraw()};
  q("prv").onclick=function(){window.open("index.html?r="+slug+"&d="+(R.design||"classic")+"&c="+encodeURIComponent(R.color||""),"_blank")};
}

/* पेस्ट बॉक्स: तैयार कोड से पूरी दुकान भरना */
function fillFromCode(text,R,M){
  var x=JSON.parse(text.replace(/^[^{]*/,"").replace(/[^}]*$/,""));
  var list=x.menu||[];
  list.forEach(function(m){if(!m.n||!(+m.p>0))throw new Error("डिश का नाम या रेट अधूरा है: "+(m.n||"?"))});
  ["name","tagline","city","address","phone","whatsapp","hours","upi","upiName","maps","instagram","facebook","banner","tables","design","color"]
    .forEach(function(k){if(x[k]!==undefined)R[k]=x[k]});
  if(!list.length)return;
  var cats=[],old=M.items;
  M.items=list.map(function(m,i){
    var label=m.cat||"Menu",c=cats.filter(function(c){return c.l===label})[0];
    if(!c){c={k:"c"+cats.length,l:label};cats.push(c)}
    var o=old.filter(function(o){return o.n.toLowerCase()===String(m.n).toLowerCase()})[0];
    return Object.assign({id:"x"+Date.now()+"_"+i,h:0,veg:true,addon:false,sp:0,d:"",ing:"",how:"",best:"",t:"",e:"🍽️"},o||{},m,{cat:c.k,p:+m.p,h:+m.h||(o&&o.h)||0});
  });
  M.cats=cats;
  if(R.offer&&!M.items.some(function(i){return i.n===R.offer.dish}))R.offer.dish="";
}
