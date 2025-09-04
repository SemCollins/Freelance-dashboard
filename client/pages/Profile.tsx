import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

import PageHeader from "@/components/layout/PageHeader";

export default function Profile() {
  const [name, setName] = useState("Alex Freelancer");
  const [email, setEmail] = useState("alex@example.com");
  const [password, setPassword] = useState("");

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <PageHeader title="Profile" />
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="text-base">Profile Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
              <p className="text-xs text-muted-foreground">For demo purposes only.</p>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <Button className="bg-gradient-to-r from-indigo-500 to-violet-500 text-white hover:opacity-95">Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
