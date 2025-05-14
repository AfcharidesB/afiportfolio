interface SkillTagProps {
  name: string
}

export function SkillTag({ name }: SkillTagProps) {
  return (
    <div className="rounded-md border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#1e293b] px-3 py-1 text-sm font-medium text-[#64748b] dark:text-[#94a3b8] shadow-sm transition-colors hover:border-[#3b82f6] dark:hover:border-[#60a5fa] hover:text-[#3b82f6] dark:hover:text-[#60a5fa]">
      {name}
    </div>
  )
}
