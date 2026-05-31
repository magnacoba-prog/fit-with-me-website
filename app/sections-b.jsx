/* ===================== TESTIMONIALS ===================== */
const TESTI = [
  ["https://images.pexels.com/photos/31245340/pexels-photo-31245340.jpeg?auto=compress&cs=tinysrgb&w=200",
   "I've never felt stronger or more confident in my life. Fit With Me gave me a routine I actually look forward to — and results that finally lasted.",
   "Sarah M.", "Austin, TX"],
  ["https://images.pexels.com/photos/28967866/pexels-photo-28967866.jpeg?auto=compress&cs=tinysrgb&w=200",
   "The personalized attention is everything. My coach knows exactly when to push me and when to celebrate. I'm in the best shape of my life.",
   "Jessica R.", "Denver, CO"],
  ["https://images.pexels.com/photos/866027/pexels-photo-866027.jpeg?auto=compress&cs=tinysrgb&w=200",
   "As a busy business owner, I needed something flexible. The plans fit my schedule perfectly and the support never, ever stops.",
   "Maria L.", "Miami, FL"],
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-blush/25">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div className="text-center max-w-[620px] mx-auto">
          <Reveal><Eyebrow center>Client Stories</Eyebrow></Reveal>
          <Reveal delay={80}><SectionTitle className="mt-6">Strength, in their words</SectionTitle></Reveal>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-7">
          {TESTI.map(([img, quote, name, city], i) => (
            <Reveal key={name} delay={i * 110}>
              <div className="h-full bg-paper border border-blush p-9 flex flex-col">
                <IconQuote size={34} className="text-blush" />
                <div className="mt-4 flex gap-1 text-gold">
                  {[0,1,2,3,4].map((s) => <IconStar key={s} size={16} />)}
                </div>
                <p className="mt-5 font-serif text-[1.32rem] leading-[1.5] text-ink/90 flex-1">"{quote}"</p>
                <div className="mt-7 flex items-center gap-4">
                  <img src={img} alt={name} loading="lazy" className="h-[52px] w-[52px] rounded-full object-cover" />
                  <div>
                    <div className="font-sans text-[15px] font-medium text-ink">{name}</div>
                    <div className="flex items-center gap-1 font-sans text-[12.5px] text-body/75">
                      <IconMapPin size={13} className="text-gold" /> {city}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== BLOG ===================== */
function Blog() {
  const [modal, setModal] = useState(null);
  const featured = ARTICLES.slice(0, 3);

  return (
    <section id="blog" className="py-24 md:py-32">
      {modal && <ArticleModal article={modal} onClose={() => setModal(null)} />}
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-[560px]">
            <Reveal><Eyebrow>The Journal</Eyebrow></Reveal>
            <Reveal delay={80}><SectionTitle className="mt-6">Notes on strength &amp; living well</SectionTitle></Reveal>
          </div>
          <Reveal delay={140}>
            <a href="#/journal" className="inline-flex items-center gap-2 font-sans text-[12px] tracking-[0.16em] uppercase text-gold hover:gap-3 transition-all">
              View all articles <IconArrowRight size={15} />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-7">
          {featured.map((art, i) => (
            <Reveal key={art.id} delay={i * 110}>
              <article className="group h-full flex flex-col cursor-pointer">
                <div className="overflow-hidden">
                  <img src={art.image} alt={art.title} loading="lazy"
                       className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-6 flex-1 flex flex-col">
                  <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-gold">{art.category}</span>
                  <h3 className="mt-3 font-serif text-[1.55rem] leading-[1.22] text-ink group-hover:text-gold transition-colors">{art.title}</h3>
                  <p className="mt-3 font-sans text-body text-[0.96rem] leading-relaxed flex-1">{art.excerpt}</p>
                  <button
                    onClick={() => setModal(art)}
                    className="mt-5 min-h-[44px] inline-flex items-center gap-2 font-sans text-[12px] tracking-[0.14em] uppercase text-ink group-hover:gap-3 transition-all self-start bg-transparent border-0 p-0 cursor-pointer focus:outline-none"
                  >
                    Read More <IconArrowRight size={15} className="text-gold" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== FAQ ===================== */
const FAQS = [
  ["How much does coaching cost?", "Memberships start at $97/month for the Starter tier and scale up based on session frequency and support. Every plan is month-to-month — no long contracts, and you can change or pause anytime."],
  ["How soon will I see results?", "Most clients feel stronger and more energized within the first three to four weeks. Visible changes typically follow around the 8–12 week mark, depending on your starting point and consistency. We track progress together so you always know it's working."],
  ["What happens after I sign up?", "You'll start with a complimentary consultation to map your goals, schedule, and any history we should know. From there your coach builds a personalized plan, and your first session is usually booked within the same week."],
  ["Do you offer a guarantee?", "Absolutely. If you complete your sessions and follow your plan for 30 days and don't feel real progress, we'll work with you at no extra cost until you do. Your results are the whole point."],
  ["How do we stay in touch between sessions?", "Every member gets messaging access to their coach through the training app. Growth and Premium members receive priority responses and weekly check-ins, so support never stops when you leave the gym."],
];

function FAQItem({ q, a, open, onToggle }) {
  return (
    <div className="border-b border-blush">
      <button onClick={onToggle} className="w-full flex items-center justify-between gap-6 py-6 text-left group">
        <span className="font-serif text-[1.35rem] text-ink group-hover:text-gold transition-colors">{q}</span>
        <span className="shrink-0 h-9 w-9 flex items-center justify-center border border-ink/20 text-ink transition-colors group-hover:border-gold group-hover:text-gold">
          {open ? <IconMinus size={18} /> : <IconPlus size={18} />}
        </span>
      </button>
      <div style={{ maxHeight: open ? "260px" : "0px", opacity: open ? 1 : 0 }}
           className="overflow-hidden transition-all duration-500 ease-out">
        <p className="pb-7 pr-12 font-sans text-body text-[1rem] leading-[1.85] max-w-[640px]">{a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-24 md:py-32 bg-blush/25">
      <div className="mx-auto max-w-[820px] px-6 md:px-10">
        <div className="text-center">
          <Reveal><Eyebrow center>Good to Know</Eyebrow></Reveal>
          <Reveal delay={80}><SectionTitle className="mt-6">Questions, answered</SectionTitle></Reveal>
        </div>
        <Reveal delay={140}>
          <div className="mt-12">
            {FAQS.map(([q, a], i) => (
              <FAQItem key={q} q={q} a={a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ===================== CONTACT ===================== */
function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => { e.preventDefault(); setSent(true); };
  const field = "w-full bg-paper border border-ink/20 px-4 py-3.5 font-sans text-[15px] text-ink placeholder-body/50 focus:outline-none focus:border-gold transition-colors";

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-14 md:gap-20 items-center">
          <div>
            <Reveal><Eyebrow>Let's Begin</Eyebrow></Reveal>
            <Reveal delay={80}>
              <SectionTitle className="mt-6">Your first step starts here</SectionTitle>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 font-sans text-body text-[1.05rem] leading-[1.85] max-w-[460px]">
                Tell us a little about your goals and we'll match you with the right coach and plan. No pressure, no commitment — just a conversation about what's possible.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex items-center gap-3 text-body">
                <span className="h-11 w-11 flex items-center justify-center border border-gold/40 text-gold"><IconClock size={20} /></span>
                <div>
                  <div className="font-sans text-[15px] text-ink">Usually responds within 24 hours</div>
                  <div className="font-sans text-[13px] text-body/70">Real humans, every time.</div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="bg-blush/30 border border-blush p-8 md:p-10">
              {sent ? (
                <div className="py-16 text-center">
                  <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-gold/15 text-gold">
                    <IconCheckCircle size={34} />
                  </div>
                  <h3 className="mt-6 font-serif text-[2rem] text-ink">Thank you!</h3>
                  <p className="mt-3 font-sans text-body text-[1rem] max-w-[320px] mx-auto leading-relaxed">
                    Your message is on its way. We'll be in touch within 24 hours to get you started.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sans text-[12px] tracking-[0.12em] uppercase text-body/80 mb-2">Name</label>
                      <input required type="text" placeholder="Your name" className={field} />
                    </div>
                    <div>
                      <label className="block font-sans text-[12px] tracking-[0.12em] uppercase text-body/80 mb-2">Email</label>
                      <input required type="email" placeholder="you@email.com" className={field} />
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans text-[12px] tracking-[0.12em] uppercase text-body/80 mb-2">Service Interest</label>
                    <select required defaultValue="" className={`${field} appearance-none cursor-pointer`}>
                      <option value="" disabled>Select a service…</option>
                      <option>1-on-1 Coaching</option>
                      <option>Strength Program</option>
                      <option>Nutrition Guidance</option>
                      <option>Not sure yet — help me choose</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-sans text-[12px] tracking-[0.12em] uppercase text-body/80 mb-2">Message</label>
                    <textarea rows="4" placeholder="Tell us about your goals…" className={`${field} resize-none`}></textarea>
                  </div>
                  <button type="submit"
                          className="w-full flex items-center justify-center gap-2 bg-rose text-white font-sans text-[13px] tracking-[0.12em] uppercase px-6 py-4 hover:bg-roseDk transition-colors duration-300">
                    Send Message <IconArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ===================== FOOTER ===================== */
function Footer() {
  const socials = [[IconInstagram, "Instagram"], [IconLinkedin, "LinkedIn"], [IconPinterest, "Pinterest"]];
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10 py-16">
        <div className="flex flex-col items-center text-center gap-8">
          <a href="#top" className="font-serif text-[30px] tracking-[0.02em]">Fit With Me</a>
          <p className="font-sans text-[14px] text-paper/55 tracking-[0.06em]">Your health is our priority.</p>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="font-sans text-[13px] tracking-[0.1em] uppercase text-paper/70 hover:text-gold transition-colors">{label}</a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {socials.map(([Icon, label]) => (
              <a key={label} href="#" aria-label={label}
                 className="h-11 w-11 flex items-center justify-center border border-paper/20 text-paper/80 hover:border-gold hover:text-gold transition-colors">
                <Icon size={19} />
              </a>
            ))}
          </div>

          <div className="w-full h-px bg-paper/12 mt-2"></div>
          <p className="font-sans text-[12.5px] text-paper/45 leading-relaxed">
            © 2025 Fit With Me · Proudly serving strong women across the US
          </p>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Testimonials, Blog, FAQ, Contact, Footer });
