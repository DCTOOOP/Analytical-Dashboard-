import ReactECharts from 'echarts-for-react'
import * as echarts from 'echarts'
import { SUSPECT_DATA } from '../data'

export default function SuspectChart() {
  const rev    = [...SUSPECT_DATA.data].reverse()
  const labels = rev.map(d => '···'+d.suspect.slice(-6))
  const counts = rev.map(d => d.case_count)
  const option = {
    backgroundColor:'transparent',
    tooltip:{ trigger:'axis', axisPointer:{type:'shadow'}, backgroundColor:'#fff', borderColor:'#e5e7eb', borderWidth:1, borderRadius:10, textStyle:{color:'#111827',fontSize:12},
      formatter(p){ const i=p[0].dataIndex; const item=SUSPECT_DATA.data[SUSPECT_DATA.data.length-1-i]; const top=item.case_names.slice(0,3).join(', '); return `<div style="font-weight:700;margin-bottom:5px">${item.suspect}</div><div>Cases: <b>${item.case_count}</b></div><div style="color:#9ca3af;font-size:10px;margin-top:4px">${top}${item.case_names.length>3?'…':''}</div>` }
    },
    grid:{ left:8, right:48, top:8, bottom:8, containLabel:true },
    xAxis:{ type:'value', axisLabel:{color:'#9ca3af',fontSize:10}, splitLine:{lineStyle:{color:'#f3f4f6',type:'dashed'}}, axisLine:{show:false} },
    yAxis:{ type:'category', data:labels, axisLabel:{color:'#6b7280',fontSize:10,fontFamily:'monospace'}, axisLine:{lineStyle:{color:'#f3f4f6'}}, axisTick:{show:false} },
    series:[{ type:'bar', data:counts, barMaxWidth:20,
      label:{show:true,position:'right',color:'#6b7280',fontSize:10,formatter:'{c}'},
      itemStyle:{ borderRadius:[0,5,5,0], color(params){ const r=params.value/22; return new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:`rgba(13,148,136,${0.25+r*0.45})`},{offset:1,color:`rgba(13,148,136,${0.6+r*0.4})`}]) } },
      emphasis:{itemStyle:{color:new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:'rgba(13,148,136,0.55)'},{offset:1,color:'#0d9488'}])}}
    }],
    animation:true, animationDuration:1100, animationEasing:'cubicOut'
  }
  return <ReactECharts option={option} style={{height:300}} />
}