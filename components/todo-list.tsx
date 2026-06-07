"use client"

import { ClipboardList } from "lucide-react"
import { TodoItem } from "@/components/todo-item"
import type { Todo } from "@/lib/types"

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/15 bg-white/5 py-12 text-center backdrop-blur-sm">
        <div className="flex size-12 items-center justify-center rounded-full bg-white/10">
          <ClipboardList className="size-6 text-violet-300" aria-hidden="true" />
        </div>
        <p className="text-sm text-muted-foreground">No tasks yet. Add one to get started!</p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}
