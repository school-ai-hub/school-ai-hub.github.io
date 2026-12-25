(() => {
'use strict';
const sets=window.ET_LISTEN||[], picker=document.getElementById('script-set'),list=document.getElementById('script-list');
const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
picker.replaceChildren(...sets.map((_,i)=>new Option('第'+(i+1)+'回',String(i))));
const q=Number(new URLSearchParams(location.search).get('set'))-1;
picker.value=String(Number.isInteger(q)&&q>=0&&q<sets.length?q:0);
function render(){
 const set=sets[Number(picker.value)];list.replaceChildren();
 if(!set){list.append(node('p','原稿を読み込めませんでした。'));return;}
 list.append(node('h2','第'+(Number(picker.value)+1)+'回'));
 for(const g of set.groups){const box=node('article',null,'panel passage'),text=node('pre',g.transcript);text.lang='en';box.append(node('h3',g.title),text);list.append(box);}
}
picker.addEventListener('change',render);document.getElementById('print-sheet').addEventListener('click',()=>window.print());render();
})();
