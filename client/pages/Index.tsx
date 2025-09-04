import React, { useMemo } from "react";
import { NavLink } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight, Briefcase, DollarSign, ListTodo } from "lucide-react";

const monthlyEarnings = [
  { month: "Jan", earnings: 3200 },
  { month: "Feb", earnings: 4200 },
  { month: "Mar", earnings: 3800 },
  { month: "Apr", earnings: 5100 },
  { month: "May", earnings: 6100 },
  { month: "Jun", earnings: 7200 },
  { month: "Jul", earnings: 6800 },
  { month: "Aug", earnings: 7400 },
  { month: "Sep", earnings: 6900 },
  { month: "Oct", earnings: 7700 },
  { month: "Nov", earnings: 8200 },
  { month: "Dec", earnings: 8800 },
];

const taskTypes = [
  { name: "Design", value: 12, fill: "hsl(var(--primary))" },
  { name: "Development", value: 20, fill: "hsl(var(--accent))" },
  { name: "Review", value: 8, fill: "hsl(var(--muted-foreground))" },
];

const recentActivity = [
  { id: 1, title: "Delivered homepage redesign", meta: "Project Nova", time: "2h ago" },
  { id: 2, title: "Sent proposal for branding", meta: "Acme Co.", time: "Yesterday" },
  { id: 3, title: "Fixed mobile nav issue", meta: "StudioX", time: "Mon" },
  { id: 4, title: "Kickoff meeting completed", meta: "Aster Labs", time: "Sun" },
];

export default function Index() {
  const chartConfig = useMemo(
    () => ({
      earnings: {
        label: "Earnings ($)",
        color: "hsl(var(--primary))",
      },
    }),
    [],
  );

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <CardContent>
          <div className="flex flex-col-reverse items-stretch gap-4 md:flex-row md:items-center">
            <div className="md:flex-1">
              <h2 className="text-lg font-semibold">Welcome back, Alex 👋</h2>
              <p className="mt-1 text-sm text-muted-foreground">Here's what's happening with your freelance clients this month.</p>
              <div className="mt-4 flex gap-3">
                <NavLink to="/projects" className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-indigo-500 to-violet-500 px-3 py-2 text-sm font-medium text-white shadow">New Project</NavLink>
                <NavLink to="/clients" className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium">View Clients</NavLink>
              </div>
            </div>
            <div className="md:w-56">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=8" alt="Workspace" className="h-36 w-full rounded-lg object-cover shadow-lg float-medium" />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="overflow-hidden border-0 bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between p-5">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <Briefcase className="h-4 w-4 opacity-80" />
          </CardHeader>
          <CardContent className="p-5 pt-0">
            <div className="text-3xl font-bold">27</div>
            <p className="text-xs opacity-80">3 active, 8 this quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Earnings (YTD)</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$84,200</div>
            <p className="text-xs text-muted-foreground">+12.4% from last year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Tasks Due</CardTitle>
            <ListTodo className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <div className="text-3xl font-bold">9</div>
              <Badge variant="secondary" className="mb-1">3 today</Badge>
            </div>
            <p className="text-xs text-muted-foreground">Keep up the great work</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Monthly Earnings</CardTitle>
            <a href="#" className="text-xs text-primary hover:underline inline-flex items-center">
              View report <ArrowUpRight className="ml-1 h-3 w-3" />
            </a>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-72 aspect-auto overflow-hidden">
              <BarChart data={monthlyEarnings}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltipContent />} cursor={{ fill: "hsl(var(--muted))" }} />
                <Legend content={<ChartLegendContent />} />
                <Bar dataKey="earnings" fill="var(--color-earnings)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Task Types</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-72 aspect-auto overflow-hidden">
              <PieChart>
                <Tooltip content={<ChartTooltipContent />} />
                <Pie data={taskTypes} dataKey="value" nameKey="name" innerRadius={36} outerRadius={60} paddingAngle={4} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Activity</CardTitle>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground">See all</a>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((a) => (
                <div key={a.id} className="flex items-start gap-3 rounded-md border p-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-1" />
                  <div className="flex-1">
                    <div className="text-sm font-medium leading-tight">{a.title}</div>
                    <div className="text-xs text-muted-foreground">{a.meta}</div>
                  </div>
                  <div className="text-xs text-muted-foreground">{a.time}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">At a Glance</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-2 gap-3 text-sm">
              <li className="rounded-md border p-3">
                <div className="text-muted-foreground">Avg. Rate</div>
                <div className="mt-1 text-lg font-semibold">$65/hr</div>
              </li>
              <li className="rounded-md border p-3">
                <div className="text-muted-foreground">Utilization</div>
                <div className="mt-1 text-lg font-semibold">78%</div>
              </li>
              <li className="rounded-md border p-3">
                <div className="text-muted-foreground">Open Invoices</div>
                <div className="mt-1 text-lg font-semibold">3</div>
              </li>
              <li className="rounded-md border p-3">
                <div className="text-muted-foreground">Avg. Delivery</div>
                <div className="mt-1 text-lg font-semibold">4.2 days</div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
