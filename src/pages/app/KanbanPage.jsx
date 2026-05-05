import { useState } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { Plus, MoreHorizontal, Calendar, User } from 'lucide-react'
import { kanbanColumns as initialColumns } from '../../data/mockData'

const priorityColors = { High: 'badge-red', Medium: 'badge-orange', Low: 'badge-gray' }

function TaskCard({ task, index }) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`card p-3 cursor-grab active:cursor-grabbing select-none transition-shadow ${snapshot.isDragging ? 'shadow-xl shadow-orbit-accent/20 rotate-1 opacity-90' : ''}`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-sm font-medium text-orbit-text leading-snug">{task.title}</p>
            <button className="text-orbit-muted hover:text-orbit-text shrink-0"><MoreHorizontal size={14} /></button>
          </div>
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className={priorityColors[task.priority]}>{task.priority}</span>
            <span className="badge-cyan">{task.tag}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-orbit-muted">
            <span className="flex items-center gap-1"><Calendar size={10} />{task.dueDate}</span>
            <span className="w-6 h-6 rounded-full bg-orbit-accent/20 border border-orbit-accent/30 flex items-center justify-center text-orbit-accent font-bold text-xs">{task.assignee}</span>
          </div>
        </div>
      )}
    </Draggable>
  )
}

export default function KanbanPage() {
  const [columns, setColumns] = useState(initialColumns)
  const colOrder = ['todo', 'inprogress', 'review', 'done']

  const onDragEnd = ({ source, destination }) => {
    if (!destination) return
    if (source.droppableId === destination.droppableId && source.index === destination.index) return

    const srcCol = columns[source.droppableId]
    const dstCol = columns[destination.droppableId]
    const srcTasks = [...srcCol.tasks]
    const [moved] = srcTasks.splice(source.index, 1)

    if (source.droppableId === destination.droppableId) {
      srcTasks.splice(destination.index, 0, moved)
      setColumns({ ...columns, [source.droppableId]: { ...srcCol, tasks: srcTasks } })
    } else {
      const dstTasks = [...dstCol.tasks]
      dstTasks.splice(destination.index, 0, moved)
      setColumns({
        ...columns,
        [source.droppableId]: { ...srcCol, tasks: srcTasks },
        [destination.droppableId]: { ...dstCol, tasks: dstTasks },
      })
    }
  }

  const totalTasks = Object.values(columns).reduce((sum, c) => sum + c.tasks.length, 0)

  return (
    <div className="space-y-5 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Kanban Board</h1>
          <p className="section-sub">{totalTasks} tasks across {colOrder.length} stages</p>
        </div>
        <button className="btn-primary"><Plus size={16} />Add Task</button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
          {colOrder.map(colId => {
            const col = columns[colId]
            return (
              <div key={colId} className="flex flex-col gap-3 min-w-[280px] w-72 shrink-0">
                {/* Column header */}
                <div className="flex items-center gap-2 px-1">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: col.color }} />
                  <h3 className="font-semibold text-orbit-text text-sm flex-1">{col.title}</h3>
                  <span className="text-xs text-orbit-muted bg-orbit-border rounded-full px-2 py-0.5">{col.tasks.length}</span>
                  <button className="text-orbit-muted hover:text-orbit-text"><Plus size={14} /></button>
                </div>

                {/* Droppable */}
                <Droppable droppableId={colId}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`flex flex-col gap-2.5 flex-1 min-h-[200px] rounded-xl p-2 transition-colors ${snapshot.isDraggingOver ? 'bg-orbit-accent/5 outline outline-2 outline-dashed outline-orbit-accent/30' : 'bg-orbit-surface/50'}`}
                    >
                      {col.tasks.map((task, i) => (
                        <TaskCard key={task.id} task={task} index={i} />
                      ))}
                      {provided.placeholder}
                      {col.tasks.length === 0 && !snapshot.isDraggingOver && (
                        <div className="flex-1 flex items-center justify-center text-orbit-muted text-xs py-8">Drop tasks here</div>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            )
          })}
        </div>
      </DragDropContext>
    </div>
  )
}
