const el=s=>document.querySelector(s), title=el('strong'), plot=el('#plot'), btn=el('button')
const mint='#62e5ca', amber='#ffc16c'
function line(label,bars,max,count){
 return '<div class=line><span>'+label+'</span>'+bars.map(([n,c])=>'<i style="background:'+c+';width:'+n/max*65+'%"></i>').join('')+' '+count+'</div>'
}
function render(){
 const a=Array.from(document.querySelectorAll('input'),x=>{
 x.previousElementSibling.value=x.value
 return Number(x.value)
 })
 btn.disabled=false
 try{
 const rows=plan(...a)
 const peak=Math.max(...rows.map(r=>r.next))
 title.textContent=peak+' peak pods · '+rows.filter(r=>r.limited).length+' min capped'
 plot.innerHTML=rows.map(r=>line('T+'+r.minute+'m · '+Math.round(r.cpu)+'%',[[r.next,r.limited?amber:mint]],a[1],r.next)).join('')
 el('pre').textContent=JSON.stringify(manifest(...a),null,2)
 }catch(e){title.textContent=e.message;plot.innerHTML='';btn.disabled=true;el('pre').textContent=''}
}
document.oninput=render
btn.onclick=()=>{
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([el('pre').textContent],{type:'application/json'}))
 link.download='kube-scale.json'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
render()
