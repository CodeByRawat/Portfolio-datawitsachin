/* Add-ons for Claude, sold on Gumroad */
const ADDONS = [
  {
    title: 'Amazon Research',
    text: 'See what buyers complain about most. Claude reads Amazon products, page metadata and reviews, worst first.',
    needs: 'For Mac, with Claude Desktop and Chrome',
    price: '$5',
    buy: 'https://sachinrawat68.gumroad.com/l/amazon-research-mcp',
    details: '/amazon-research-mcp/',
  },
  {
    title: 'Amazon Affiliate',
    text: 'Ask for products and get your own affiliate links back, ready for a blog post or video description.',
    needs: 'For Mac and Windows, with Claude Desktop',
    price: '$5',
    buy: 'https://sachinrawat68.gumroad.com/l/blfwy',
    details: '/amazon-affiliate-mcp/',
  },
]

export function ClaudeMcp() {
  return (
    <section id="claude-mcp" className="mx-auto max-w-[1180px] scroll-mt-8 px-6 pb-24 sm:px-10 md:pb-32">
      <h2 className="mb-8 text-sm font-normal text-muted">Claude MCP</h2>
      {ADDONS.map((a) => (
        <article
          key={a.title}
          className="grid gap-6 border-t border-ink/15 py-10 sm:py-14 md:grid-cols-[1.1fr_1fr_auto] md:items-center md:gap-12"
        >
          <h3 className="text-4xl font-normal tracking-[-0.02em] lg:text-5xl">{a.title}</h3>
          <div>
            <p className="text-[17px] leading-relaxed text-ink/80">{a.text}</p>
            <p className="mt-2 text-[14px] text-muted">{a.needs}</p>
          </div>
          <div className="flex items-center gap-6 md:flex-col md:items-stretch md:gap-3 md:text-center">
            <a
              href={a.buy}
              aria-label={`Buy for ${a.price}: ${a.title}, on Gumroad`}
              className="whitespace-nowrap rounded-full bg-accent px-8 py-4 text-[15px] font-medium text-paper transition-colors duration-200 ease-out-strong hover:bg-accent-strong"
            >
              Buy for {a.price}
            </a>
            <a href={a.details} aria-label={`See details: ${a.title}`} className="py-2 text-[15px] underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              See details
            </a>
          </div>
        </article>
      ))}
      <p className="border-t border-ink/15 pt-6 text-[14px] text-muted">
        Payment and download on Gumroad. Not made or endorsed by Amazon or Anthropic.
      </p>
    </section>
  )
}
