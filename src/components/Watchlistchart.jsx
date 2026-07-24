import ReactECharts from 'echarts-for-react'
import { WATCHLIST_DATA } from '../data'

const COLORS = ['#0d9488','#2dd4bf','#5eead4','#99f6e4','#14b8a6','#0f766e','#6366f1','#8b5cf6']
function fmt(n){ if(n>=1e7) return (n/1e7).toFixed(1)+'Cr'; if(n>=1e5) return (n/1e5).toFixed(1)+'L'; if(n>=1e3) return (n/1e3).toFixed(1)+'K'; return String(n) }

export default function WatchlistChart() {
  const data  = WATCHLIST_DATA.data
  const total = data.reduce((s,d)=>s+d.count,0)
  const option = {
    backgroundColor:'transparent',
    tooltip:{ trigger:'item', backgroundColor:'#fff', borderColor:'#e5e7eb', borderWidth:1, borderRadius:10, textStyle:{color:'#111827',fontSize:12},
      formatter(p){ return `<div style="font-weight:700;color:${p.color};margin-bottom:5px">${p.name}</div><div>Count: <b>${p.value.toLocaleString()}</b></div><div>Share: <b>${p.percent}%</b></div>` }
    },
    legend:{show:false},
    graphic:[{type:'text',left:'center',top:'38%',style:{text:`${fmt(total)}\nTotal`,textAlign:'center',fontSize:13,fontWeight:700,fill:'#111827',lineHeight:20}}],
    series:[{ type:'pie', radius:['44%','68%'], center:['50%','48%'], avoidLabelOverlap:true,
      itemStyle:{borderWidth:2,borderColor:'#fff'},
      label:{show:true,formatter(p){return `{n|${p.name}}\n{v|${fmt(p.value)}}`},rich:{n:{fontSize:10,color:'#6b7280',lineHeight:15},v:{fontSize:11,fontWeight:700,color:'#111827',lineHeight:15}}},
      labelLine:{length:8,length2:10,lineStyle:{color:'#d1d5db'}},
      emphasis:{scale:true,scaleSize:5,itemStyle:{shadowBlur:16,shadowColor:'rgba(13,148,136,0.25)'}},
      data:data.map((d,i)=>({name:d.name,value:d.count,itemStyle:{color:COLORS[i%COLORS.length]}})),
      animationType:'scale', animationEasing:'elasticOut', animationDuration:1400
    }]
  }
  return (
    <div>
      <ReactECharts option={option} style={{height:260}} />
      <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:10,marginTop:6}}>
        {data.map((d,i)=>(<div key={i} style={{display:'flex',alignItems:'center',gap:5}}>
          <div style={{width:8,height:8,borderRadius:'50%',background:COLORS[i%COLORS.length]}}/>
          <span style={{fontSize:11,color:'#6b7280',fontWeight:500}}>{d.name}</span>
        </div>))}
      </div>
    </div>
  )
}