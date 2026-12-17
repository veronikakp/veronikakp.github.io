function setup(){
 const filters=document.querySelector('.filters');
 if(!filters)return;
 filters.hidden=false;
 const buttons=filters.querySelectorAll('button'),rows=document.querySelectorAll('.row');
 function show(group){
 let count=0;
 for(const btn of buttons)btn.setAttribute('aria-pressed',String(group===btn.dataset.filter));
 for(const row of rows){row.hidden=!!group&&row.dataset.group!==group;if(!row.hidden)count++}
 filters.querySelector('[role=status]').textContent=count+' / '+rows.length;
 }
 filters.onclick=e=>{if(e.target.tagName==='BUTTON')show(e.target.dataset.filter)};
 show('');
}
setup();
