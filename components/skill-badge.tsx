interface SkillBadgeProps {
  name: string
  color?: "pink" | "purple" | "cyan" | "blue"
}

export function SkillBadge({ name, color = "pink" }: SkillBadgeProps) {
  const bgColors = {
    pink: "bg-pink-500/10 hover:bg-pink-500/20",
    purple: "bg-purple-500/10 hover:bg-purple-500/20",
    cyan: "bg-cyan-500/10 hover:bg-cyan-500/20",
    blue: "bg-blue-500/10 hover:bg-blue-500/20",
  }

  const textColors = {
    pink: "text-pink-500",
    purple: "text-purple-500",
    cyan: "text-cyan-500",
    blue: "text-blue-500",
  }

  const borderColors = {
    pink: "border-pink-500/20",
    purple: "border-purple-500/20",
    cyan: "border-cyan-500/20",
    blue: "border-blue-500/20",
  }

  return (
    <div
      className={`rounded-full ${bgColors[color]} ${textColors[color]} border ${borderColors[color]} px-3 py-1 text-sm font-medium transition-colors`}
    >
      {name}
    </div>
  )
}
