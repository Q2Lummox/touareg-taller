import {start} from './run.mjs';
const S=process.env.SHOTS||'/tmp/';
const {b,p,errs}=await start({width:390,height:844},{ui:{lecBomba:true}});
const w=t=>p.waitForTimeout(t);
await p.evaluate(()=>__v3.tab('taller')); await w(700);
console.log('fila hub:', await p.evaluate(()=>[...document.querySelectorAll('.vrow b')].some(x=>x.textContent==='Lecciones aprendidas')));
await p.evaluate(()=>__v3.go('lecciones')); await w(800); await p.screenshot({path:S+'1-vacia.png'});
// añadir el ejemplo de la bomba
await p.evaluate(()=>[...document.querySelectorAll('.lecej')][0].click()); await w(700); await p.screenshot({path:S+'2-form.png'});
console.log('donde:', await p.evaluate(()=>document.querySelector('.lcwhere').textContent));
await p.evaluate(()=>[...document.querySelectorAll('#shBox .dacts .btn2')].find(b=>/Guardar/.test(b.textContent)).click()); await w(900);
await p.evaluate(()=>[...document.querySelectorAll('.lecej')][0]?.click()); await w(600);
await p.evaluate(()=>[...document.querySelectorAll('#shBox .dacts .btn2')].find(b=>/Guardar/.test(b.textContent)).click()); await w(900);
console.log('n lecciones:', await p.evaluate(()=>window.__v3.x?.S?.v2?.lecciones?.length ?? Object.keys(window.__store?.lecciones||{}).length));
await p.screenshot({path:S+'3-lista.png'});
// guía de la bomba
await p.evaluate(()=>__v3.go('guias')); await w(800);
await p.evaluate(()=>{ const g=[...document.querySelectorAll('.gcard')].find(c=>/bomba/i.test(c.textContent)); g?g.querySelector('.gmain').click():document.querySelector('.pgrp summary')?.click(); }); await w(500);
await p.evaluate(()=>{ const g=[...document.querySelectorAll('.gcard')].find(c=>/bomba/i.test(c.textContent)); g?.querySelector('.gmain').click(); }); await w(900);
console.log('guía lecbox:', await p.evaluate(()=>document.querySelector('#shBox .lecbox')?.textContent.slice(0,120)));
await p.screenshot({path:S+'4-guia.png'});
// reparación en curso
await p.evaluate(()=>document.querySelector('#shBox .grep')?.click()); await w(1000);
console.log('rep lecbox:', await p.evaluate(()=>!!document.querySelector('#shBox .reprun .lecbox')), await p.evaluate(()=>!!document.querySelector('#shBox .lecnote')));
await p.screenshot({path:S+'5-rep.png'});
// filtro de aire: no debe salir
await p.evaluate(()=>{ document.querySelector('#shBox .dacts .btn2:last-child')?.click(); }); await w(500);
// terminar con lección
await p.evaluate(()=>[...document.querySelectorAll('#shBox .dacts .btn2')].find(b=>/Terminar/.test(b.textContent))?.click()); await w(800);
const hasFin=await p.evaluate(()=>!!document.querySelector('#rfLec')); console.log('fin campo:', hasFin);
await p.evaluate(()=>{ const t=document.querySelector('#rfLec'); if(t) t.value='Comprobar el termostato antes de rellenar. Si está pegado no circula.'; }); await p.screenshot({path:S+'6-fin.png'});
await p.evaluate(()=>[...document.querySelectorAll('#shBox .dacts .btn2')].find(b=>/Guardar y terminar/.test(b.textContent))?.click()); await w(1500);
console.log('tras terminar:', await p.evaluate(()=>(window.__v3.x?.S?.v2?.lecciones||[]).map(l=>l.titulo+' | '+l.claves+' | '+(l.guias||[]).join())));
errs.length&&console.log('ERRS', errs); await b.close();
