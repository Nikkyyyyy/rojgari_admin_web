import { MdRefresh } from 'react-icons/md'
import { Area, AreaChart, PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from 'recharts'

interface ActiveUsersPanelProps {
  value: number
  history: number[]
  refreshIntervalSeconds: number
  updatedLabel: string
}

export function ActiveUsersPanel({ value, history, refreshIntervalSeconds, updatedLabel }: ActiveUsersPanelProps) {
  const gaugeMax = Math.max(value, ...history, 1)
  const gaugeData = [{ value }]
  const sparklineData = history.map((count, index) => ({ index, count }))

  return (
    <section className="dashboard-panel reports-panel" aria-label="Active users">
      <div className="dashboard-panel__header reports-panel__header">
        <div>
          <h2>2. Active Users (Right Now)</h2>
          <p>Users who made an authenticated request in the last 5 minutes</p>
        </div>
      </div>

      <div className="reports-gauge">
        <ResponsiveContainer width="100%" height={180}>
          <RadialBarChart
            data={gaugeData}
            cx="50%"
            cy="50%"
            innerRadius="70%"
            outerRadius="100%"
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis type="number" domain={[0, gaugeMax]} angleAxisId={0} tick={false} />
            <RadialBar dataKey="value" cornerRadius={30} fill="#22c55e" background={{ fill: '#e7f8ee' }} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="reports-gauge__center">
          <strong>{value}</strong>
          <span>Active Users</span>
        </div>
      </div>

      <div className="reports-sparkline">
        <ResponsiveContainer width="100%" height={56}>
          <AreaChart data={sparklineData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="activeUsersSparklineFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="count"
              stroke="#22c55e"
              strokeWidth={2}
              fill="url(#activeUsersSparklineFill)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="reports-panel__footer">
        <span className="reports-live-dot" aria-hidden="true" />
        <span>Auto refresh every {refreshIntervalSeconds} seconds . {updatedLabel}</span>
        <MdRefresh className="reports-panel__footer-icon" aria-hidden="true" />
      </div>
    </section>
  )
}