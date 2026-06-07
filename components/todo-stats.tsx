import { ListTodo, CheckCircle2, Circle } from "lucide-react"

interface TodoStatsProps {
  total: number
  completed: number
  remaining: number
}

export function TodoStats({ total, completed, remaining }: TodoStatsProps) {
  const stats = [
    { label: "Total", value: total, icon: ListTodo, color: "text-violet-300" },
    { label: "Completed", value: completed, icon: CheckCircle2, color: "text-cyan-300" },
    { label: "Remaining", value: remaining, icon: Circle, color: "text-amber-300" },
  ]

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-3 text-center shadow-lg shadow-black/20 backdrop-blur-xl"
        >
          <Icon className={`size-5 ${color}`} aria-hidden="true" />
          <span className="text-2xl font-semibold tabular-nums text-foreground">{value}</span>
          <span className="text-xs text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  )
}
