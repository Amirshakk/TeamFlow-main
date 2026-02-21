import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import KPICard from './components/KPICard'
import ChartWidget from './components/ChartWidget'
import LeaderboardWidget from './components/LeaderboardWidget'
import ReferralWidget from './components/ReferralWidget'
import { mockKPIs, mockChartData, mockLeaderboard, mockReferralData } from '@/data/mockData'
import { Skeleton } from '@/components/ui/Skeleton'

export default function Dashboard() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-96 rounded-2xl lg:col-span-2" />
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Tasks"
          value={mockKPIs.totalTasks}
          subtitle={`${mockKPIs.completedTasks} completed`}
          trend="+12%"
        />
        <KPICard
          title="Active Projects"
          value={mockKPIs.activeProjects}
          subtitle="Across teams"
          trend="+5"
        />
        <KPICard
          title="Team Members"
          value={mockKPIs.teamMembers}
          subtitle="Active users"
          trend="+3"
        />
        <KPICard
          title="Revenue"
          value={`$${(mockKPIs.revenue / 1000).toFixed(0)}k`}
          subtitle="This month"
          trend={`+${mockKPIs.growth}%`}
        />
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <ChartWidget data={mockChartData} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ReferralWidget data={mockReferralData} />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <LeaderboardWidget data={mockLeaderboard} />
      </motion.div>
    </motion.div>
  )
}

