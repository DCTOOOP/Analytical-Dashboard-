export default function ChartCard({ title, subtitle, accent = 'teal', delay = 1, children }) {
  const accents = {
    teal:   'from-teal-500 to-cyan-400',
    indigo: 'from-indigo-500 to-violet-400',
    cyan:   'from-cyan-500 to-teal-400',
    violet: 'from-violet-500 to-purple-400',
  }
  return (
    <div className={`bg-white rounded-2xl overflow-hidden card-hover fade-in-up delay-${delay}`}
         style={{boxShadow:'0 1px 3px rgba(0,0,0,0.06),0 4px 16px rgba(0,0,0,0.04)'}}>
      <div className={`h-[3px] w-full bg-gradient-to-r ${accents[accent]}`} />
      <div className="px-6 pt-4 pb-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-800">{title}</p>
            <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>
          </div>
          <span className="text-gray-300 text-lg cursor-pointer hover:text-gray-400 px-1">···</span>
        </div>
        {children}
      </div>
    </div>
  )
}