import './index.css'
import ChartCard from './components/ChartCard'
import UserStatsChart from './components/UserStatsChart'
import CircleDataChart from './components/CircleDataChart'
import SuspectChart from './components/SuspectChart'
import WatchlistChart from './components/WatchlistChart'

export default function App() {
  const now = new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-7" style={{maxWidth:1400,margin:'0 auto'}}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-xs text-gray-400 mt-0.5">Intelligence & Surveillance Overview</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 live-dot"/>Live
          </span>
          <span className="text-xs text-gray-400 bg-white border border-gray-200 px-3 py-1.5 rounded-full">{now}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <ChartCard title="User Stats" subtitle="CDR & IPDR records per user" accent="teal" delay={1}>
          <UserStatsChart />
        </ChartCard>
        <ChartCard title="Service Provider Stats" subtitle="Quarter-wise telecom distribution" accent="indigo" delay={2}>
          <CircleDataChart />
        </ChartCard>
        <ChartCard title="Sustel Match Graph" subtitle="Case count per suspect number" accent="cyan" delay={3}>
          <SuspectChart />
        </ChartCard>
        <ChartCard title="Data Watchlist" subtitle="Record distribution across all data types" accent="violet" delay={4}>
          <WatchlistChart />
        </ChartCard>
      </div>
    </div>
  )
}