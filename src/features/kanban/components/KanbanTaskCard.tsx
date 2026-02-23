import { Draggable } from '@hello-pangea/dnd'
import { Card } from '@/components/ui/Card'
import { Task } from '@/data/mockData'
import { Calendar } from 'lucide-react'
import { motion } from 'framer-motion'

interface KanbanTaskCardProps {
  task: Task
  index: number
}

const priorityColors = {
  low: 'bg-green-500/20 text-green-500 border-green-500/30',
  medium: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
  high: 'bg-red-500/20 text-red-500 border-red-500/30',
}

export default function KanbanTaskCard({ task, index }: KanbanTaskCardProps) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: snapshot.isDragging ? 0.8 : 1,
              scale: snapshot.isDragging ? 1.05 : 1,
            }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="hover:border-primary/50 transition-all cursor-grab active:cursor-grabbing">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-sm">{task.title}</h3>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium border ${priorityColors[task.priority]}`}
                  >
                    {task.priority}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground line-clamp-2">
                  {task.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div className="flex items-center gap-2">
                    <img
                      src={task.assignee.avatar}
                      alt={task.assignee.name}
                      className="w-6 h-6 rounded-full border border-border"
                    />
                    <span className="text-xs text-muted-foreground">
                      {task.assignee.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      )}
    </Draggable>
  )
}

