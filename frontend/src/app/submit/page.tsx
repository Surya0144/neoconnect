"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"

export default function SubmitCasePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    category: "",
    severity: "",
    department: "",
    location: "",
    description: "",
    isAnonymous: false
  })
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.category || !formData.severity || !formData.description) {
      alert("Please fill in the required fields (Category, Severity, Description).")
      return;
    }

    setIsSubmitting(true)
    
    try {
      const res = await fetch("http://localhost:5000/api/cases", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert("Case submitted successfully!")
        router.push("/dashboard")
      } else {
        alert("Failed to submit case. Please try again.")
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred. Check if the backend is running.")
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <div className="container mx-auto py-10 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Submit a Case</CardTitle>
          <CardDescription>Provide details about the issue or feedback.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select onValueChange={(val: string | null) => { if (val) setFormData({...formData, category: val})}}>
              <SelectTrigger id="category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Safety">Safety</SelectItem>
                <SelectItem value="Policy">Policy</SelectItem>
                <SelectItem value="Facilities">Facilities</SelectItem>
                <SelectItem value="HR">HR</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="severity">Severity</Label>
            <Select onValueChange={(val: string | null) => { if (val) setFormData({...formData, severity: val})}}>
              <SelectTrigger id="severity">
                <SelectValue placeholder="Select severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Low">Low</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="High">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Input id="department" placeholder="e.g. IT, HR, Operations" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" placeholder="e.g. Building A, Floor 3" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Details / Description</Label>
            <Textarea id="description" placeholder="Describe the issue..." className="min-h-[100px]" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="file">Attachment (PDF/Photo)</Label>
            <Input id="file" type="file" />
          </div>

          <div className="flex items-center space-x-2 pt-2">
            <Switch id="anonymous" checked={formData.isAnonymous} onCheckedChange={(checked) => setFormData({...formData, isAnonymous: !!checked})} />
            <Label htmlFor="anonymous">Submit Anonymously</Label>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Case"}
          </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
