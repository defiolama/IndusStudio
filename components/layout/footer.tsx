import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container flex flex-wrap items-center justify-between gap-6 py-10">
        <div>
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <span className="indus-mark" aria-hidden="true" /> IndusStudio
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">An AI application studio by IndusRouter.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <Link href="/#features" className="hover:text-primary">Features</Link>
          <Link href="/#templates" className="hover:text-primary">Templates</Link>
          <Link href="/#pricing" className="hover:text-primary">Pricing</Link>
          <a href="https://indusrouter.com" className="inline-flex items-center gap-1 hover:text-primary">IndusRouter <ArrowUpRight className="h-3 w-3" /></a>
        </nav>
      </div>
    </footer>
  )
}
