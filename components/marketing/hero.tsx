"use client"

import Link from "next/link"
import { useSession, signIn } from "next-auth/react"
import { ArrowRight, Code2, LayoutGrid, MessageSquare, Monitor, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const { data: session } = useSession()
  const begin = () => signIn(undefined, { callbackUrl: "/dashboard" })

  return (
    <section className="studio-hero relative overflow-hidden border-b py-16 md:py-24">
      <div className="studio-shell container grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" /> AI application builder
          </div>
          <h1 className="studio-display text-[clamp(3.35rem,6.2vw,6.2rem)]">
            From idea to <em className="block text-primary">working app.</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Describe what you want to build. IndusStudio brings AI-assisted development and your projects together in one workspace.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {session ? (
              <Button asChild size="lg"><Link href="/dashboard">Open workspace <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            ) : (
              <Button size="lg" onClick={begin}>Start building <ArrowRight className="ml-2 h-4 w-4" /></Button>
            )}
            <Button asChild variant="outline" size="lg"><Link href="#templates">Explore templates</Link></Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            A studio by <a href="https://indusrouter.com" className="font-semibold text-primary underline-offset-4 hover:underline">IndusRouter</a>
          </p>
        </div>
        <div className="studio-window min-w-0 overflow-hidden rounded-2xl border bg-card">
          <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="indus-mark !h-6 !w-6" aria-hidden="true" />
              <span className="truncate text-sm font-semibold">Studio workspace</span>
            </div>
            <span className="shrink-0 text-xs text-muted-foreground">Concept preview</span>
          </div>
          <div className="grid min-h-[330px] grid-cols-1 sm:grid-cols-[.85fr_1.15fr]">
            <div className="border-b bg-muted/35 p-4 sm:border-b-0 sm:border-r">
              <div className="mb-5 flex items-center gap-2 text-xs font-semibold text-muted-foreground"><MessageSquare className="h-4 w-4" /> PROJECT BRIEF</div>
              <div className="rounded-xl border bg-card p-3 text-sm leading-relaxed">
                Create a clean dashboard for tracking creative projects and upcoming deadlines.
              </div>
              <div className="mt-4 space-y-2">
                {["Project structure", "Dashboard components", "Responsive layout"].map(label => (
                  <div key={label} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {label}
                  </div>
                ))}
              </div>
            </div>
            <div className="min-w-0 p-4">
              <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex gap-2"><Monitor className="h-4 w-4 text-primary" /><Smartphone className="h-4 w-4" /></span>
                <span className="flex items-center gap-1"><Code2 className="h-4 w-4" /> Preview</span>
              </div>
              <div className="rounded-xl border bg-background p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-primary"><LayoutGrid className="h-4 w-4" /> Project overview</div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {["In progress", "Completed"].map((label, index) => (
                    <div key={label} className="rounded-lg border bg-card p-3">
                      <div className="text-2xl font-semibold text-primary">{index === 0 ? "8" : "12"}</div>
                      <div className="text-[10px] text-muted-foreground">{label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 rounded-lg border bg-card p-3">
                  <div className="mb-2 text-xs font-medium">Weekly activity</div>
                  <div className="flex h-16 items-end gap-2">
                    {[35, 66, 50, 85, 63, 100, 78].map((height, index) => <div key={index} className="flex-1 rounded-t bg-primary/60" style={{ height: height + "%" }} />)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
