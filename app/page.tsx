"use client"

import { useEffect, useState } from "react"
import { CheckSquare } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TodoForm } from "@/components/todo-form"
import { TodoStats } from "@/components/todo-stats"
import { TodoList } from "@/components/todo-list"
import type { Todo } from "@/lib/types"

const STORAGE_KEY = "v0-todos"

export default function Page() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loaded, setLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setTodos(JSON.parse(stored))
    } catch {
      // ignore malformed storage
    }
    setLoaded(true)
  }, [])

  // Persist to localStorage whenever todos change (after initial load)
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    }
  }, [todos, loaded])

  function addTodo(text: string) {
    setTodos((prev) => [
      { id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() },
      ...prev,
    ])
  }

  function toggleTodo(id: string) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const completed = todos.filter((t) => t.completed).length
  const remaining = todos.length - completed

  return (
    <main className="relative min-h-dvh overflow-hidden bg-gradient-to-br from-slate-950 to-indigo-950 px-4 py-10 sm:py-16">
      {/* Ambient accent glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 size-80 rounded-full bg-violet-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 size-80 rounded-full bg-cyan-500/20 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-xl">
        <header className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-500/30">
            <CheckSquare className="size-6" aria-hidden="true" />
          </div>
          <h1 className="text-balance bg-gradient-to-r from-violet-300 via-white to-cyan-300 bg-clip-text text-3xl font-semibold tracking-tight text-transparent">
            My Tasks
          </h1>
          <p className="text-pretty text-sm text-muted-foreground">
            Stay organized and get things done, one task at a time.
          </p>
        </header>

        <div className="flex flex-col gap-6">
          <TodoStats total={todos.length} completed={completed} remaining={remaining} />

          <Card className="border-white/10 bg-white/5 shadow-xl shadow-black/20 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-base">Add a task</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <TodoForm onAdd={addTodo} />
              <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
