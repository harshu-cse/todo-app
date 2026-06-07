"use client"

import type React from "react"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface TodoFormProps {
  onAdd: (text: string) => void
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [value, setValue] = useState("")
  const [error, setError] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) {
      setError(true)
      return
    }
    onAdd(trimmed)
    setValue("")
    setError(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Input
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            if (error) setError(false)
          }}
          placeholder="What needs to be done?"
          aria-label="New task"
          aria-invalid={error}
          className={error ? "border-destructive focus-visible:ring-destructive/40" : ""}
        />
        <Button type="submit" className="shrink-0 gap-1.5">
          <Plus className="size-4" aria-hidden="true" />
          Add Task
        </Button>
      </div>
      {error && (
        <p className="text-sm text-destructive" role="alert">
          Please enter a task before adding.
        </p>
      )}
    </form>
  )
}
