import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { ArrowRight, ArrowUpRight, BarChart3, Link2, MousePointerClick, Sparkles, Tags } from "lucide-react";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { slug: "summer-launch", destination: "acme.com/campaigns/summer-2026", clicks: "1,284", change: "+18%" },
  { slug: "read-the-guide", destination: "acme.com/resources/field-guide", clicks: "846", change: "+12%" },
  { slug: "new-arrivals", destination: "acme.com/collections/new", clicks: "392", change: "+7%" },
];

const features = [
  { icon: Tags, title: "Custom links that sound like you", text: "Turn long URLs into memorable short links, with custom slugs that are easy to recognize and share." },
  { icon: BarChart3, title: "See what gets clicked", text: "Check link activity and click trends to understand which shares are reaching people." },
  { icon: MousePointerClick, title: "Every link, easy to find", text: "Bring your links together in one tidy place and find the right one whenever you need it." },
];

export default async function Home() {
  const { isAuthenticated } = await auth();
  if (isAuthenticated) redirect("/dashboard");

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <a href="#top" aria-label="Shortly home" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#17221e] text-[#d7ff70]"><Link2 className="size-5" /></span>
          <span className="text-[19px] font-semibold">shortly</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#68716b] sm:flex"><a href="#features">Features</a><a href="#how-it-works">How it works</a></nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <SignInButton mode="modal"><Button variant="ghost" className="h-10 px-4">Sign in</Button></SignInButton>
          <SignUpButton mode="modal"><Button className="h-10 rounded-full bg-primary px-5 text-primary-foreground">Get started <ArrowUpRight /></Button></SignUpButton>
        </div>
      </header>

      <section id="top" className="mx-auto flex max-w-5xl flex-col items-center px-5 pb-12 pt-14 text-center sm:px-8 sm:pt-20 lg:pt-24">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dfe2d5] bg-white/70 px-3.5 py-1.5 text-xs font-semibold uppercase  text-[#68716b]"><Sparkles className="size-3.5 text-[#6e8d2b]" /> Good links go places</p>
        <h1 className="max-w-4xl text-5xl leading-[1.03] font-semibold  sm:text-6xl lg:text-7xl">Short links.<br /><span className="text-[#758f35]">Clear direction.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-[#68716b] sm:text-lg sm:leading-8">Turn long URLs into neat, memorable links. Share them anywhere, then see how they make their way out in the world.</p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <SignUpButton mode="modal"><Button className="h-12 rounded-full bg-[#d7ff70] px-6 text-[15px] font-semibold text-[#17221e] hover:bg-[#c9f35f]">Create your first link <ArrowRight /></Button></SignUpButton>
          <a className="px-4 py-3 text-sm font-medium text-[#68716b]" href="#features">Explore the features</a>
        </div>
      </section>

      <section aria-label="Shortly dashboard preview" className="mx-auto max-w-6xl px-4 pb-20 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-[0_24px_70px_-38px_rgba(27,39,31,0.35)]">
          <div className="flex h-12 items-center justify-between border-b border-border px-5"><div className="flex gap-2"><i className="size-2.5 rounded-full bg-[#ef8e7c]"/><i className="size-2.5 rounded-full bg-[#f0c663]"/><i className="size-2.5 rounded-full bg-[#9fca76]"/></div><span className="text-xs text-muted-foreground">app.shortly.link</span><span className="w-10"/></div>
          <div className="flex min-h-[350px]">
            <aside className="hidden w-52 shrink-0 border-r border-border p-5 sm:block"><div className="mb-8 flex items-center gap-2 text-sm font-semibold"><Link2 className="size-4"/> shortly</div><p className="mb-3 text-[10px] font-semibold uppercase text-muted-foreground">Workspace</p><p className="rounded-lg bg-muted px-2.5 py-2 text-xs font-semibold">All links</p><p className="px-2.5 py-2 text-xs text-muted-foreground">Activity</p></aside>
            <div className="min-w-0 flex-1 p-4 sm:p-7 lg:p-9">
              <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs text-[#899188]">YOUR LINK WORKSPACE</p><h2 className="mt-1 text-xl font-semibold sm:text-2xl">Your links</h2></div><span className="rounded-full bg-[#f4f6ed] px-2.5 py-1 text-[10px] font-semibold  text-[#788b48]">DEMO DATA</span></div>
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-3 sm:p-4"><span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf0dc] text-[#718a39]"><Link2 className="size-4"/></span><div className="min-w-0"><p className="truncate text-xs font-semibold sm:text-sm">Paste a long URL to shorten it</p><p className="mt-1 truncate text-[11px] text-muted-foreground">https://yourwebsite.com/your-very-long-link...</p></div><span className="ml-auto hidden shrink-0 items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs text-primary-foreground sm:flex"><Sparkles className="size-3.5"/> Shorten</span></div>
              <div className="mt-6 grid grid-cols-[minmax(0,1.3fr)_minmax(75px,0.7fr)_55px] gap-3 border-b border-[#eceee7] px-1 pb-3 text-[10px] font-semibold uppercase  text-[#a0a69e] sm:grid-cols-[minmax(0,1.5fr)_minmax(120px,1fr)_80px_65px]"><span>Short link</span><span className="hidden sm:block">Destination</span><span>Clicks</span><span>Trend</span></div>
              {links.map((link) => <div key={link.slug} className="grid grid-cols-[minmax(0,1.3fr)_minmax(75px,0.7fr)_55px] items-center gap-3 border-b border-[#f0f1ec] px-1 py-4 last:border-0 sm:grid-cols-[minmax(0,1.5fr)_minmax(120px,1fr)_80px_65px]"><div className="min-w-0"><p className="truncate text-xs font-semibold text-[#637c2f] sm:text-sm">sht.ly/{link.slug}</p><p className="mt-1 truncate text-[10px] text-[#9aa198] sm:hidden">{link.destination}</p></div><span className="hidden truncate text-xs text-[#858d84] sm:block">{link.destination}</span><span className="text-xs tabular-nums">{link.clicks}</span><span className="text-[10px] font-semibold text-[#6c8c38]">{link.change}</span></div>)}
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-[#929991]">A little preview of what your link space could look like.</p>
      </section>

      <section id="features" className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><p className="text-xs font-semibold uppercase  text-[#758f35]">Less fuss, more follow-through</p><h2 className="mt-4 text-3xl font-semibold sm:text-4xl">A better home for every link.</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">{features.map(({ icon: Icon, title, text }, index) => <article key={title} className="border-t border-border pt-5"><div className="flex justify-between"><Icon className="size-5 text-[#758f35]"/><span className="text-xs text-muted-foreground">0{index + 1}</span></div><h3 className="mt-7 text-lg font-semibold">{title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">{text}</p></article>)}</div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[0.9fr_1.1fr] lg:px-12 lg:py-24">
        <div><p className="text-xs font-semibold uppercase  text-[#758f35]">Simple from the start</p><h2 className="mt-4 max-w-md text-3xl font-semibold sm:text-4xl">From long URL to ready-to-share.</h2><p className="mt-4 max-w-md text-sm leading-6 text-[#68716b]">A short, easy flow that keeps the focus on getting your links out there.</p></div>
        <ol className="divide-y divide-[#e5e7dc]">
          {[["Drop in your URL", "Start with the page you want people to find."], ["Make it memorable", "Choose a short link that feels right for the moment."], ["Share and follow along", "Put it to work and keep an eye on how it travels."]].map(([title, text], index) => <li key={title} className="flex gap-5 py-5 first:pt-0"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e8edda] text-sm font-semibold text-[#718a39]">{index + 1}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-[#68716b]">{text}</p></div></li>)}
        </ol>
      </section>

      <section className="bg-[#17221e] px-5 py-16 text-center text-white sm:px-8 sm:py-20"><div className="mx-auto max-w-2xl"><span className="mx-auto flex size-11 items-center justify-center rounded-xl bg-[#29382e] text-[#d7ff70]"><Link2 className="size-5"/></span><h2 className="mt-6 text-3xl font-semibold sm:text-4xl">Your next great link starts here.</h2><p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-[#b3bdb3]">Make sharing simpler with short links that are easy to remember and easier to manage.</p><SignUpButton mode="modal"><Button className="mt-7 h-12 rounded-full bg-[#d7ff70] px-6 text-[#17221e] hover:bg-[#c9f35f]">Get started for free <ArrowUpRight/></Button></SignUpButton></div></section>
      <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 text-xs text-muted-foreground sm:flex-row sm:px-8 lg:px-12"><a href="#top" className="flex items-center gap-2 font-semibold text-foreground"><Link2 className="size-4"/> shortly</a><p>Short links for wherever life takes them.</p><a href="#top">Back to top <ArrowUpRight className="inline size-3"/></a></footer>
    </main>
  );
}
