import ReactECharts from 'echarts-for-react'
import * as echarts from 'echarts'
import { USER_STATS } from '../data'

export default function UserStatsChart() {
  const names = USER_STATS.data.map(d => d.name)
  const cdr   = USER_STATS.data.map(d => d.CDR)
  const ipdr  = USER_STATS.data.map(d => d.IPDR)
  const W     = Math.max(names.length * 44, 640)

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis', axisPointer: { type: 'shadow' },
      backgroundColor: '#fff', borderColor: '#e5e7eb',
      borderWidth: 1, borderRadius: 10,
      textStyle: { color: '#111827', fontSize: 12 },
      formatter(p) {
        return `<div style="font-weight:700;margin-bottom:6px">${p[0].name}</div>`
          + p.map(s => `<div style="display:flex;align-items:center;gap:8px;margin:2px 0">
            <span style="width:8px;height:8px;border-radius:50%;background:${s.color};display:inline-block"></span>
            <span style="color:#6b7280;min-width:40px">${s.seriesName}</span>
            <b>${s.value.toLocaleString()}</b></div>`).join('')
      }
    },
    legend: { top:0, right:0, textStyle:{color:'#6b7280',fontSize:11}, icon:'circle', itemWidth:8, itemHeight:8 },
    grid: { left:8, right:8, top:36, bottom:56, containLabel:true },
    xAxis: { type:'category', data:names, axisLabel:{color:'#9ca3af',fontSize:10,rotate:35,interval:0}, axisLine:{lineStyle:{color:'#f3f4f6'}}, axisTick:{show:false} },
    yAxis: { type:'value', axisLabel:{color:'#9ca3af',fontSize:10,formatter:v=>v>=1000?`${(v/1000).toFixed(0)}K`:v}, splitLine:{lineStyle:{color:'#f3f4f6',type:'dashed'}}, axisLine:{show:false} },
    series: [
      { name:'CDR', type:'bar', barMaxWidth:14, barGap:'25%', data:cdr,
        itemStyle:{ borderRadius:[4,4,0,0], color:new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'#0d9488'},{offset:1,color:'rgba(13,148,136,0.2)'}]) },
        emphasis:{itemStyle:{color:'#0f766e'}} },
      { name:'IPDR', type:'bar', barMaxWidth:14, data:ipdr,
        itemStyle:{ borderRadius:[4,4,0,0], color:new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'#2dd4bf'},{offset:1,color:'rgba(45,212,191,0.2)'}]) },
        emphasis:{itemStyle:{color:'#0d9488'}} }
    ],
    animation:true, animationDuration:1000, animationEasing:'cubicOut'
  }
  return (
    <div>
      <div style={{overflowX:'auto',overflowY:'hidden'}}>
        <div style={{width:W}}><ReactECharts option={option} style={{height:275}} /></div>
      </div>
      <p style={{fontSize:10,color:'#d1d5db',textAlign:'right',marginTop:4}}>← scroll to see all users →</p>
    </div>
  )
}