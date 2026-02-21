import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Gift, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

interface ReferralData {
  code: string
  referrals: number
  rewards: number
  status: 'active' | 'inactive'
}

interface ReferralWidgetProps {
  data: ReferralData
}

export default function ReferralWidget({ data }: ReferralWidgetProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(data.code)
    setCopied(true)
    toast.success('Referral code copied!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Gift className="w-5 h-5 text-primary" />
          <CardTitle>Referral Program</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-2">Your Referral Code</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 px-4 py-2 bg-background border border-border rounded-lg font-mono text-lg font-bold">
              {data.code}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopy}
              className="p-2 rounded-lg bg-primary hover:bg-primary/90 transition-colors"
            >
              {copied ? (
                <Check className="w-5 h-5 text-white" />
              ) : (
                <Copy className="w-5 h-5 text-white" />
              )}
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div>
            <p className="text-2xl font-bold text-primary">{data.referrals}</p>
            <p className="text-xs text-muted-foreground">Referrals</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">${data.rewards}</p>
            <p className="text-xs text-muted-foreground">Rewards</p>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <div className={`w-2 h-2 rounded-full ${data.status === 'active' ? 'bg-green-500' : 'bg-gray-500'}`} />
          <span className="text-xs text-muted-foreground capitalize">{data.status}</span>
        </div>
      </CardContent>
    </Card>
  )
}

