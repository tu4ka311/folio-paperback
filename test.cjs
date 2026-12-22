const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const ui={};for(const [,id] of html.matchAll(/id="(\w+)"/g))ui[id]={selectedIndex:0,setAttribute(k,v){assert.ok(Number.isFinite(v));this[k]=v}};
ui.trim.value='6 × 9';ui.pages.valueAsNumber=240;
const ctx=vm.createContext({document:{getElementById:id=>ui[id]}});
for(const [,js] of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))vm.runInContext(js,ctx);
assert.equal(ui.size.textContent,'6 in × 9 in');
for(const [p,g] of [[24,.375],[150,.375],[151,.5],[300,.5],[301,.625],[500,.625],[501,.75],[700,.75],[701,.875],[828,.875]])assert.equal(ctx.layout(6,9,p,0,false).inner,g);
for(const [i,max] of [828,776,812,600,828].entries()){
 assert.equal(ctx.layout(6,9,max,i,true).width,6.125);
 for(const p of [max+1,NaN,24.5,i===3?71:23])assert.throws(()=>ctx.layout(6,9,p,i,false));
}
ui.bleed.selectedIndex=1;ctx.update();assert.equal(ui.size.textContent,'6.125 in × 9.25 in');
ui.pages.valueAsNumber=0;ctx.update();assert.ok(ui.results.hidden&&ui.print.disabled);
ui.pages.valueAsNumber=150;ui.unit.selectedIndex=1;ctx.update();assert.equal(ui.inside.textContent,'9.53 mm');assert.ok(!ui.results.hidden);
console.log('PASS: all 10 gutter boundaries, 5 paper limits, invalid counts, bleed, metric rounding and form recovery');
