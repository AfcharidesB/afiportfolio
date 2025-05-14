"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  avatar: string
}

const defaultTestimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "John is an exceptional developer who delivered our project on time and exceeded our expectations. His attention to detail and problem-solving skills are impressive.",
    author: "Sarah Johnson",
    role: "CEO, TechStart",
    avatar: "/placeholder.svg?height=100&width=100",
  },
  {
    id: "2",
    quote:
      "Working with John was a pleasure. He understood our requirements quickly and implemented solutions that were both elegant and efficient.",
    author: "Michael Chen",
    role: "CTO, InnovateCorp",
    avatar: "/placeholder.svg?height=100&width=100",
  },
]

export function TestimonialsForm() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(defaultTestimonials)

  const addTestimonial = () => {
    const newTestimonial: Testimonial = {
      id: Date.now().toString(),
      quote: "",
      author: "",
      role: "",
      avatar: "",
    }
    setTestimonials([...testimonials, newTestimonial])
  }

  const updateTestimonial = (id: string, field: keyof Testimonial, value: string) => {
    setTestimonials(
      testimonials.map((testimonial) => (testimonial.id === id ? { ...testimonial, [field]: value } : testimonial)),
    )
  }

  const removeTestimonial = (id: string) => {
    setTestimonials(testimonials.filter((testimonial) => testimonial.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Testimonials</h2>
        <Button onClick={addTestimonial}>
          <Plus className="mr-2 h-4 w-4" />
          Add Testimonial
        </Button>
      </div>
      <div className="grid gap-6">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Testimonial</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeTestimonial(testimonial.id)}
                  className="h-8 w-8 text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Remove testimonial</span>
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor={`quote-${testimonial.id}`}>Quote</Label>
                <Textarea
                  id={`quote-${testimonial.id}`}
                  value={testimonial.quote}
                  onChange={(e) => updateTestimonial(testimonial.id, "quote", e.target.value)}
                  placeholder="Testimonial quote"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor={`author-${testimonial.id}`}>Author</Label>
                  <Input
                    id={`author-${testimonial.id}`}
                    value={testimonial.author}
                    onChange={(e) => updateTestimonial(testimonial.id, "author", e.target.value)}
                    placeholder="Author name"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor={`role-${testimonial.id}`}>Role</Label>
                  <Input
                    id={`role-${testimonial.id}`}
                    value={testimonial.role}
                    onChange={(e) => updateTestimonial(testimonial.id, "role", e.target.value)}
                    placeholder="Author role and company"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor={`avatar-${testimonial.id}`}>Avatar URL</Label>
                <Input
                  id={`avatar-${testimonial.id}`}
                  value={testimonial.avatar}
                  onChange={(e) => updateTestimonial(testimonial.id, "avatar", e.target.value)}
                  placeholder="https://example.com/avatar.jpg"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Save Testimonial
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
