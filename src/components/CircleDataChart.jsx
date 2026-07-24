import ReactECharts from 'echarts-for-react'
import * as echarts from 'echarts'
import { CIRCLE_DATA } from '../data'

const PROVIDER_COLORS = {Airtel:'#f43f5e',BSNL:'#f59e0b','BSNL/MTNL':'#f97316',JIO:'#0d9488',VI:'#6366f1',Vodafone:'#10b981',YTU:'#8b5cf6'}

export default function CircleDataChart() {
  const rows = CIRCLE_DATA.data.circle_data
  const quarters = rows.map(d => d.quarter)
  const providers = ['Airtel','BSNL','BSNL/MTNL','JIO','VI','Vodafone','YTU']
  const series = providers.map((p,i) => ({
    name:p, type:'bar', stack:'total', barMaxWidth:52, emphasis:{focus:'series'},
    itemStyle:{ color:new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:PROVIDER_COLORS[p]},{offset:1,color:PROVIDER_COLORS[p]+'88'}]), borderRadius:i===providers.length-1?[5,5,0,0]:[0,0,0,0] },
    data:rows.map(d => d[p]||0)
  }))
  const option = {
    backgroundColor:'transparent',
    tooltip:{ trigger:'axis', axisPointer:{type:'shadow'}, backgroundColor:'#fff', borderColor:'#e5e7eb', borderWidth:1, borderRadius:10, textStyle:{color:'#111827',fontSize:12},
      formatter(p){ const total=p.reduce((s,x)=>s+x.value,0); return `<div style="font-weight:700;margin-bottom:6px">${p[0].axisValue}</div>`+p.map(s=>`<div style="display:flex;align-items:center;gap:8px;margin:2px 0"><span style="width:8px;height:8px;border-radius:50%;background:${s.color};display:inline-block"></span><span style="color:#6b7280;min-width:70px">${s.seriesName}</span><b>${s.value.toLocaleString()}</b></div>`).join('')+`<div style="border-top:1px solid #f3f4f6;margin-top:6px;padding-top:6px;font-weight:700">Total: ${total.toLocaleString()}</div>`}
    },
    legend:{ bottom:0, textStyle:{color:'#6b7280',fontSize:10}, icon:'circle', itemWidth:7, itemHeight:7 },
    grid:{ left:8, right:8, top:8, bottom:48, containLabel:true },
    xAxis:{ type:'category', data:quarters, axisLabel:{color:'#6b7280',fontSize:12,fontWeight:600}, axisLine:{lineStyle:{color:'#f3f4f6'}}, axisTick:{show:false} },
    yAxis:{ type:'value', axisLabel:{color:'#9ca3af',fontSize:10,formatter:v=>v>=1000?`${(v/1000).toFixed(0)}K`:v}, splitLine:{lineStyle:{color:'#f3f4f6',type:'dashed'}}, axisLine:{show:false} },
    series, animation:true, animationDuration:1200, animationEasing:'cubicOut'
  }
  return <ReactECharts option={option} style={{height:300}} />
}