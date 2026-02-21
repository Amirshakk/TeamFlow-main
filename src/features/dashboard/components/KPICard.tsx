import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter'
import { TrendingUp } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  subtitle: string
  trend: string
}

export default function KPICard({ title, value, subtitle, trend }: KPICardProps) {
  const isString = typeof value === 'string'
  const isCurrency = isString && value.includes('$')
  const isPercentage = isString && value.includes('%')
  
  let numericValue: number
  if (typeof value === 'number') {
    numericValue = value
  } else if (isCurrency) {
    numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0
  } else {
    numericValue = parseInt(value.toString().replace(/[^0-9]/g, '')) || 0
  }
  
  const animatedValue = useAnimatedCounter(numericValue, 2000)
  
  let displayValue: string | number
  if (isCurrency) {
    displayValue = `$${animatedValue}k`
  } else if (isPercentage) {
    displayValue = `${animatedValue}%`
  } else {
    displayValue = animatedValue
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Card className="hover:border-primary/50 transition-colors">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{title}</p>
            <h3 className="text-3xl font-bold mb-1">{displayValue}</h3>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
          <div className="flex items-center gap-1 text-primary">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">{trend}</span>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

