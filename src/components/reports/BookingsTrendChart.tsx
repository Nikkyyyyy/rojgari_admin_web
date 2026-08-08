import { MdInfoOutline } from 'react-icons/md'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { BookingsTrendPoint } from '../../types/reports'

interface BookingsTrendChartProps {
  data: BookingsTrendPoint[]
}

export function BookingsTrendChart({ data }: BookingsTrendChartProps) {
  return (
    <section className="dashboard-panel reports-panel" aria-label="Booking trends">
      <div className="dashboard-panel__header reports-panel__header">
        <div>
          <h2>1. Bookings Trend (Last 24 Hours)</h2>
          <p>Bookings created per hour over the last 24 hours</p>
        </div>
      </div>

      <div className="reports-trend-chart">
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ top: 8, right: 12, left: 6, bottom: 18 }}>
            <defs>
              <linearGradient id="bookingsTrendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#287cf0" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#287cf0" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8e5ef" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: '#6e7191' }}
              interval="preserveStartEnd"
              minTickGap={28}
              axisLine={{ stroke: '#e8e5ef' }}
              tickLine={false}
              label={{ value: 'Time (Local)', position: 'insideBottom', offset: -6, fontSize: 12, fill: '#6e7191' }}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 12, fill: '#6e7191' }}
              width={28}
              axisLine={false}
              tickLine={false}
              label={{ value: 'Bookings', angle: -90, position: 'insideLeft', fontSize: 12, fill: '#6e7191', offset: 0 }}
            />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="count"
              name="Bookings"
              stroke="#287cf0"
              strokeWidth={2}
              fill="url(#bookingsTrendFill)"
              dot={{ r: 3, stroke: '#287cf0', strokeWidth: 1, fill: '#287cf0' }}
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p className="reports-panel__note">
        <MdInfoOutline aria-hidden="true" />
        Showing hourly booking counts. Times are displayed in your local timezone.
      </p>
    </section>
  )
}