import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Quote } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  avatar: string
}

export function TestimonialCard({ quote, author, role, avatar }: TestimonialCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-0">
        <Quote className="h-8 w-8 text-primary/40" />
      </CardHeader>
      <CardContent className="pt-4">
        <p className="mb-4 text-muted-foreground">{quote}</p>
        <div className="flex items-center gap-3">
          <img
            src={avatar || "/placeholder.svg"}
            alt={author}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <p className="font-medium">{author}</p>
            <p className="text-sm text-muted-foreground">{role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
