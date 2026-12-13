function plan(min,max,target,burst){
 let pods=min
 return Array.from({length:24},(_,t)=>{
   const demand=Math.round(min*target*(t<5?.8:t<14?burst:1.1))
   const cpu=demand/pods
   const raw=Math.ceil(demand/target)
   const desired=Math.abs(cpu/target-1)<=.100000001?pods:raw
   const next=Math.max(min,Math.min(max,desired))
   const row={minute:t,demand,cpu,pods,next,limited:desired>max}
   pods=next
   return row
 })
}
function manifest(min,max,target){
 return {apiVersion:'autoscaling/v2',kind:'HorizontalPodAutoscaler',metadata:{name:'traffic-demo'},spec:{
 scaleTargetRef:{apiVersion:'apps/v1',kind:'Deployment',name:'traffic-demo'},
 minReplicas:min,maxReplicas:max,metrics:[{type:'Resource',resource:{name:'cpu',target:{type:'Utilization',averageUtilization:target}}}]
 }}
}
if(typeof module!=='undefined')module.exports={plan,manifest}
