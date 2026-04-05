"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, Plus, Shield, User, Mail } from "lucide-react"

export function MembersView() {
  const { familyMembers, addFamilyMember, toggleMemberActive, userRole } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newName, setNewName] = useState("")
  const [newRole, setNewRole] = useState<"admin" | "member">("member")

  const isAdmin = userRole === "admin"

  const handleAddMember = () => {
    if (newName.trim()) {
      addFamilyMember({
        name: newName.trim(),
        role: newRole,
        isActive: true
      })
      setIsModalOpen(false)
      setNewName("")
      setNewRole("member")
    }
  }

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
  }

  if (!isAdmin) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Member Management</h1>
          <p className="text-muted-foreground">Manage family members and access</p>
        </div>
        <Card className="border-0 shadow-sm bg-card">
          <CardContent className="p-8 text-center">
            <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-foreground font-medium">Admin Access Required</p>
            <p className="text-sm text-muted-foreground">Only administrators can manage family members</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Member Management</h1>
          <p className="text-muted-foreground">Manage family members and access</p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Member
        </Button>
      </div>

      {/* Members List */}
      <div className="space-y-3">
        {familyMembers.map((member) => (
          <Card key={member.id} className="border-0 shadow-sm bg-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className={member.isActive ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}>
                      {getInitials(member.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground flex items-center gap-2">
                      {member.name}
                      {member.role === "admin" && (
                        <Badge className="bg-primary text-primary-foreground">
                          <Shield className="w-3 h-3 mr-1" />
                          Admin
                        </Badge>
                      )}
                    </p>
                    <p className="text-sm text-muted-foreground capitalize">{member.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={member.isActive ? "default" : "secondary"} className={member.isActive ? "bg-primary text-primary-foreground" : ""}>
                    {member.isActive ? "Active" : "Disabled"}
                  </Badge>
                  <Switch
                    checked={member.isActive}
                    onCheckedChange={() => toggleMemberActive(member.id)}
                    className={member.isActive ? "data-[state=checked]:bg-primary" : ""}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {familyMembers.length === 0 && (
        <Card className="border-0 shadow-sm bg-card">
          <CardContent className="p-8 text-center">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No family members added yet</p>
          </CardContent>
        </Card>
      )}

      {/* Add Member Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Add Family Member
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <FieldGroup>
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input
                  placeholder="Enter member name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="h-11"
                />
              </Field>
              <Field>
                <FieldLabel>Role</FieldLabel>
                <Select value={newRole} onValueChange={(v) => setNewRole(v as "admin" | "member")}>
                  <SelectTrigger className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="member">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Member
                      </div>
                    </SelectItem>
                    <SelectItem value="admin">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Admin
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddMember}
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
              disabled={!newName.trim()}
            >
              <Mail className="w-4 h-4" />
              Invite
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
