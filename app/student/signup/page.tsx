"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function StudentSignupPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [grade, setGrade] = useState("")
  const [rollNo, setRollNo] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await fetch("http://localhost:5000/student/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, grade, rollNo, username, password })
      })
      const text = await res.text()
      let data: any = null
      try { data = text ? JSON.parse(text) : null } catch { /* not json */ }
      if (!res.ok) {
        const msg = (data && (data.error || data.message)) || text || "Signup failed"
        throw new Error(msg)
      }
      // Save and redirect to home (logged in) or to login
      localStorage.setItem("tatva_user", JSON.stringify(data ?? {}))
      router.push("/")
    } catch (err: any) {
      setError(err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create Student Account</CardTitle>
          <CardDescription>Enter your details to get started</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <Input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input placeholder="Class (e.g., 6, 7, 8...)" value={grade} onChange={(e) => setGrade(e.target.value)} required />
            <Input placeholder="Roll No" value={rollNo} onChange={(e) => setRollNo(e.target.value)} required />
            <Input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
            <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button className="w-full" disabled={loading} type="submit">
              {loading ? "Creating account..." : "Create Account"}
            </Button>
          </form>
          <p className="mt-4 text-sm text-center">
            Already have an account? <Link href="/student/login" className="text-primary underline">Sign in</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
