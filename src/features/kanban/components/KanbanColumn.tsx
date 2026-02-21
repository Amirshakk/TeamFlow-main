import { Droppable } from '@hello-pangea/dnd'
import { Card } from '@/components/ui/Card'
import KanbanTaskCard from './KanbanTaskCard'
import { Task } from '@/data/mockData'

interface KanbanColumnProps {
  column: { id: string; title: string }
  tasks: Task[]
}

export default function KanbanColumn({ column, tasks }: KanbanColumnProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-4">
        <h2 className="text-lg font-semibold mb-1">{column.title}</h2>
        <span className="text-sm text-muted-foreground">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 min-h-[400px] rounded-2xl p-4 transition-colors ${
              snapshot.isDraggingOver
                ? 'bg-primary/5 border-2 border-primary border-dashed'
                : 'bg-card/50 border border-border'
            }`}
          >
            <div className="space-y-3">
              {tasks.map((task, index) => (
                <KanbanTaskCard key={task.id} task={task} index={index} />
              ))}
              {provided.placeholder}
            </div>
          </div>
        )}
      </Droppable>
    </div>
  )
}

