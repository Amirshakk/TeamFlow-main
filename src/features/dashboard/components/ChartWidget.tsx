import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface ChartData {
  date: string
  value: number
  label: string
}

interface ChartWidgetProps {
  data: ChartData[]
}

export default function ChartWidget({ data }: ChartWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#5E5CE6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#5E5CE6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
            <XAxis 
              dataKey="label" 
              stroke="#A0A0A0"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#A0A0A0"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1A1A1A',
                border: '1px solid #262626',
                borderRadius: '0.75rem',
                color: '#FFFFFF',
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#5E5CE6"
              strokeWidth={3}
              dot={{ fill: '#5E5CE6', r: 4 }}
              activeDot={{ r: 6, fill: '#5E5CE6' }}
              style={{ filter: 'drop-shadow(0 0 8px rgba(94, 92, 230, 0.5))' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

