"use client";

import { SKILL_GROUPS } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code2, Database, Layers, Terminal } from "lucide-react";

const GROUP_ICONS: Record<string, React.ReactNode> = {
  languages: <Terminal className="h-4 w-4 text-primary" />,
  frameworks: <Code2 className="h-4 w-4 text-primary" />,
  systems: <Database className="h-4 w-4 text-primary" />,
};

export function StackSection() {
  return (
    <section id="stack" className="py-16 sm:py-20">
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
          <Layers className="h-4 w-4" />
          <span>Capabilities</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Technical Skills &amp; Competencies
        </h2>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-4 flex h-auto flex-wrap justify-start gap-1 bg-secondary p-1 text-secondary-foreground">
          <TabsTrigger value="all">All Domains</TabsTrigger>
          {SKILL_GROUPS.map((group) => (
            <TabsTrigger key={group.id} value={group.id}>
              {group.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="mt-0 grid gap-4 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <Card key={group.id} className="border border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-foreground">
                  {GROUP_ICONS[group.id]}
                  <span>{group.label}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 pt-0">
                {group.items.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="font-mono text-xs font-medium"
                  >
                    {item}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {SKILL_GROUPS.map((group) => (
          <TabsContent key={group.id} value={group.id} className="mt-0">
            <Card className="border border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-foreground">
                  {GROUP_ICONS[group.id]}
                  <span>{group.label}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 pt-0">
                {group.items.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="font-mono text-xs font-medium"
                  >
                    {item}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
