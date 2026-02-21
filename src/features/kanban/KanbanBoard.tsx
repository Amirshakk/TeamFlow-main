import { useState } from 'react'
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd'
import { Card } from '@/components/ui/Card'
import { mockTasks, Task } from '@/data/mockData'
import KanbanColumn from './components/KanbanColumn'
import { motion } from 'framer-motion'

type TaskStatus = 'todo' | 'in-progress' | 'done'

const columns: { id: TaskStatus; title: string }[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks)

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter((task) => task.status === status)
  }

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result

    if (!destination) return

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return
    }

    const task = tasks.find((t) => t.id === draggableId)
    if (!task) return

    const newStatus = destination.droppableId as TaskStatus
    const updatedTask = { ...task, status: newStatus }

    setTasks((prevTasks) => {
      const newTasks = [...prevTasks]
      
      // Remove the dragged task
      const taskIndex = newTasks.findIndex((t) => t.id === draggableId)
      newTasks.splice(taskIndex, 1)
      
      // Get tasks in the destination column (sorted by their original order)
      const destColumnTasks = newTasks
        .filter((t) => t.status === newStatus)
        .sort((a, b) => {
          // Maintain original order by finding original indices
          const aIndex = prevTasks.findIndex((t) => t.id === a.id)
          const bIndex = prevTasks.findIndex((t) => t.id === b.id)
          return aIndex - bIndex
        })
      
      // Insert the updated task at the correct position
      destColumnTasks.splice(destination.index, 0, updatedTask)
      
      // Replace tasks in destination column
      const otherTasks = newTasks.filter((t) => t.status !== newStatus)
      
      return [...otherTasks, ...destColumnTasks]
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full"
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Kanban Board</h1>
        <p className="text-muted-foreground">Drag and drop tasks to update their status</p>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
          {columns.map((column, index) => (
            <motion.div
              key={column.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <KanbanColumn
                column={column}
                tasks={getTasksByStatus(column.id)}
              />
            </motion.div>
          ))}
        </div>
      </DragDropContext>
    </motion.div>
  )
}

