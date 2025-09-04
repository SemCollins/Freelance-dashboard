import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useApp } from "@/context/AppProvider";

const clients = [
  { id: "c1", name: "Acme Co.", email: "hello@acme.com", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=11" },
  { id: "c2", name: "StudioX", email: "contact@studiox.com", avatar: "https://images.unsplash.com/photo-1545996124-1c8b6d6e2a84?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=7" },
  { id: "c3", name: "Aster Labs", email: "team@asterlabs.com", avatar: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=9" },
];

import PageHeader from "@/components/layout/PageHeader";

export default function Clients() {
  const { search } = useApp();

  const filtered = clients.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-4">
      <PageHeader title="Clients" />
      <Card>
        <CardHeader>
          <CardTitle>Clients</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {filtered.map((c) => (
              <li key={c.id} className="flex items-center gap-3 rounded-md border p-3">
                <Avatar>
                  <AvatarImage src={c.avatar} />
                  <AvatarFallback>{c.name.split(" ").map((n) => n[0]).slice(0,2).join("")}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-muted-foreground">{c.email}</div>
                </div>
                <div>
                  <a className="text-sm text-primary" href={`mailto:${c.email}`}>Email</a>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
