import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Trophy, Medal, Award } from 'lucide-react'
import { motion } from 'framer-motion'

interface LeaderboardUser {
  id: string
  name: string
  avatar: string
  points: number
  tasksCompleted: number
  rank: number
}

interface LeaderboardWidgetProps {
  data: LeaderboardUser[]
}

const getRankIcon = (rank: number) => {
  if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />
  if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />
  if (rank === 3) return <Award className="w-5 h-5 text-amber-600" />
  return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
}

export default function LeaderboardWidget({ data }: LeaderboardWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Leaderboard</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center justify-center w-8">
                {getRankIcon(user.rank)}
              </div>
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full border-2 border-border"
              />
              <div className="flex-1">
                <p className="font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">
                  {user.tasksCompleted} tasks completed
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">{user.points.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

