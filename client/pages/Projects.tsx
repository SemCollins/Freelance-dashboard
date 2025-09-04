import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { useApp } from "@/context/AppProvider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";

function statusVariant(status: string) {
  switch (status) {
    case "Completed":
      return "default" as const;
    case "In Progress":
      return "secondary" as const;
    case "Review":
      return "outline" as const;
    case "Planning":
      return "destructive" as const;
    default:
      return "secondary" as const;
  }
}

import PageHeader from "@/components/layout/PageHeader";

export default function Projects() {
  const { projects, search } = useApp();
  const [selected, setSelected] = useState<string | null>(null);
  const selectedProject = projects.find((p) => p.id === selected) || null;

  const filtered = projects.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.status.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      <PageHeader title="Projects" />
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Client Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Deadline</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow key={p.id} onClick={() => setSelected(p.id)} className="cursor-pointer">
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="h-10 w-10 rounded-md object-cover shadow-sm" />
                        <div>
                          <div className="font-medium">{p.name}</div>
                          <div className="text-xs text-muted-foreground">Client project</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(new Date(p.deadline), "MMM d, yyyy")}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedProject?.name || "Project"}</DialogTitle>
          </DialogHeader>
          <div className="p-4">
            {selectedProject ? (
              <div className="space-y-3">
                <img src={selectedProject.image} className="w-full rounded-md object-cover" />
                <div className="text-sm">Status: <strong>{selectedProject.status}</strong></div>
                <div className="text-sm">Deadline: {format(new Date(selectedProject.deadline), "PPP")}</div>
              </div>
            ) : (
              <div>No project selected</div>
            )}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <button className="rounded-md border px-3 py-2">Close</button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
