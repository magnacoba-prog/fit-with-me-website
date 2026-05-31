function JournalPage() {
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const PER_PAGE = 6;
  const total = ARTICLES.length;
  const totalPages = Math.ceil(total / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const shown = ARTICLES.slice(start, start + PER_PAGE);

  const goTo = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <React.Fragment>
      {modal && <ArticleModal article={modal} onClose={() => setModal(null)} />}

      {/* page header */}
      <section className="pt-36 pb-14 bg-blush/20 border-b border-blush">
        <div className="mx-auto max-w-[1180px] px-6 md:px-10">
          <a href="#" className="inline-flex items-center gap-2 font-sans text-[12px] tracking-[0.18em] uppercase text-body/60 hover:text-gold transition-colors mb-8">
            <span style={{ display:"inline-flex", transform:"rotate(180deg)" }}><IconArrowRight size={14} /></span>
            Back to Home
          </a>
          <Eyebrow>The Journal</Eyebrow>
          <SectionTitle className="mt-5">All Articles</SectionTitle>
          <p className="mt-4 font-sans text-body text-[1.04rem] leading-relaxed max-w-[500px]">
            Training, nutrition, mindset, and recovery — everything you need to build a life of strength.
          </p>
          <p className="mt-4 font-sans text-[13px] text-body/50">
            Showing {start + 1}–{Math.min(start + PER_PAGE, total)} of {total} articles
          </p>
        </div>
      </section>

      {/* articles grid */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1180px] px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {shown.map((art, i) => (
              <Reveal key={art.id} delay={i * 70}>
                <article className="group h-full flex flex-col">
                  <div className="overflow-hidden">
                    <img src={art.image} alt={art.title} loading="lazy"
                         className="h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mt-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-3">
                      <span className="font-sans text-[11px] tracking-[0.22em] uppercase text-gold">{art.category}</span>
                      <span className="font-sans text-[11px] text-body/45">{art.date}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-[1.45rem] leading-[1.2] text-ink group-hover:text-gold transition-colors"
                        style={{ display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>
                      {art.title}
                    </h3>
                    <p className="mt-3 font-sans text-body text-[0.95rem] leading-relaxed flex-1"
                       style={{ display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>
                      {art.excerpt}
                    </p>
                    <button
                      onClick={() => setModal(art)}
                      className="mt-5 min-h-[44px] inline-flex items-center gap-2 font-sans text-[12px] tracking-[0.16em] uppercase text-ink group-hover:gap-3 transition-all self-start bg-transparent border-0 p-0 cursor-pointer focus:outline-none focus-visible:underline"
                    >
                      Read More <IconArrowRight size={14} className="text-gold" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* pagination */}
          <div className="mt-16 md:mt-20 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-blush pt-10">
            <p className="font-sans text-[13px] text-body/55">
              Showing {start + 1}–{Math.min(start + PER_PAGE, total)} of {total} articles
            </p>
            <div className="flex items-center gap-2">
              {/* prev */}
              <button
                onClick={() => goTo(page - 1)} disabled={page === 1}
                aria-label="Previous page"
                className="h-10 w-10 flex items-center justify-center border border-ink/20 text-ink disabled:opacity-30 disabled:cursor-not-allowed hover:enabled:bg-ink hover:enabled:text-paper hover:enabled:border-ink transition-colors"
              >
                <span style={{ display:"inline-flex", transform:"rotate(180deg)" }}><IconArrowRight size={16} /></span>
              </button>

              {/* page numbers — desktop only */}
              <div className="hidden sm:flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button key={p} onClick={() => goTo(p)}
                          className={`h-10 w-10 font-sans text-[14px] transition-colors ${p === page
                            ? "bg-ink text-paper border border-ink"
                            : "border border-ink/20 text-ink hover:bg-ink hover:text-paper hover:border-ink"}`}>
                    {p}
                  </button>
                ))}
              </div>
              {/* mobile: page count */}
              <span className="sm:hidden font-sans text-[14px] text-body px-4">{page} / {totalPages}</span>

              {/* next */}
              <button
                onClick={() => goTo(page + 1)} disabled={page === totalPages}
                aria-label="Next page"
                className="h-10 w-10 flex items-center justify-center border border-ink/20 text-ink disabled:opacity-30 disabled:cursor-not-allowed hover:enabled:bg-ink hover:enabled:text-paper hover:enabled:border-ink transition-colors"
              >
                <IconArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </React.Fragment>
  );
}

Object.assign(window, { JournalPage });
