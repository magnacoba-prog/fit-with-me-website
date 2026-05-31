const { useState } = React;

/* ===================== HERO ===================== */
function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center justify-center text-center overflow-hidden">
      <img
        src="https://images.pexels.com/photos/416809/pexels-photo-416809.jpeg?auto=compress&cs=tinysrgb&w=1260"
        alt="Woman training with focus and strength"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/45 to-ink/70"></div>

      <div className="relative z-10 px-6 max-w-[920px] mx-auto">
        <Reveal>
          <Eyebrow center>Personal Training Gym · For Women</Eyebrow>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-7 font-serif font-light text-white text-[clamp(2.8rem,8vw,5.8rem)] leading-[1.02] tracking-[-0.015em]">
            Strong Looks<br />Good on You
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-7 mx-auto max-w-[560px] font-sans text-white/85 text-[clamp(1rem,2.2vw,1.18rem)] leading-relaxed">
            Personalized coaching built around your life, your goals, and your strength. Real training for women ready to feel powerful in their own bodies.
          </p>
        </Reveal>
        <Reveal delay={360}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#contact"
                 style={{ background:"#C72C48", color:"#fff", border:"2px solid #C72C48" }}
                 className="inline-flex items-center justify-center gap-2 font-sans text-[14px] tracking-[0.08em] uppercase px-8 py-4 transition-opacity duration-300 hover:opacity-90 cursor-pointer">
                Get Started Today
              </a>
              <a href="#services"
                 style={{ background:"#fff", color:"#C72C48", border:"2px solid #fff" }}
                 className="inline-flex items-center justify-center gap-2 font-sans text-[14px] tracking-[0.08em] uppercase px-8 py-4 transition-opacity duration-300 hover:opacity-85 cursor-pointer">
                Explore Services
              </a>
            </div>
        </Reveal>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/70">
        <span className="font-sans text-[11px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="h-10 w-px bg-white/40 animate-pulse"></span>
      </div>
    </section>
  );
}

/* ===================== ABOUT / TRUST ===================== */
const BADGES = [["5-Star Rated", "Loved by every client"], ["200+ Clients", "Transformed and counting"], ["US-Based", "Coaching coast to coast"]];

function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <Reveal className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full border border-blush hidden md:block"></div>
            <img
              src="https://images.pexels.com/photos/14623670/pexels-photo-14623670.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Coach and client during a personal training session"
              loading="lazy"
              className="relative w-full h-[480px] md:h-[560px] object-cover"
            />
          </Reveal>

          <div>
            <Reveal><Eyebrow>Our Story</Eyebrow></Reveal>
            <Reveal delay={80}>
              <SectionTitle className="mt-6">Training that respects your time — and your strength</SectionTitle>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-7 space-y-5 font-sans text-body text-[1.04rem] leading-[1.85] max-w-[520px]">
                <p>Fit With Me began with a simple belief: every woman deserves training that fits her real life, not the other way around. We pair expert coaching with programs designed around your schedule — never punishing, always purposeful.</p>
                <p>From your very first session to your hundredth, you'll have a coach who knows your name, your goals, and celebrates every win along the way. This is fitness that makes you feel powerful, capable, and entirely yourself.</p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-10 grid grid-cols-3 gap-4 max-w-[520px]">
                {BADGES.map(([t, s]) => (
                  <div key={t} className="text-center md:text-left">
                    <div className="flex items-center gap-2 justify-center md:justify-start text-gold">
                      <IconCheckCircle size={18} />
                      <span className="font-serif text-[1.45rem] text-ink leading-none">{t}</span>
                    </div>
                    <p className="mt-2 font-sans text-[12.5px] text-body/80 leading-snug">{s}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== SERVICES ===================== */
const SERVICES = [
  [IconDumbbell, "1-on-1 Coaching",
   "Private sessions tailored entirely to your goals, with a coach who adapts every workout to how you feel that day.",
   "Our certified trainers create fully customized workout plans based on your fitness level, goals, and preferences. You'll receive real-time form correction, motivation, and adjustments every session. Perfect for beginners or anyone wanting personalized attention."],
  [IconSparkle, "Strength Programs",
   "Progressive, structured plans that build real, lasting strength — no guesswork, just steady results you can see and feel.",
   "Follow scientifically-designed progressive training plans that build sustainable muscle and strength. Each program includes detailed video guides, form tips, and weekly progress tracking. No guesswork — just proven methods that deliver results."],
  [IconApple, "Nutrition Guidance",
   "Simple, sustainable eating plans designed around your life, so fueling your body never feels like another diet.",
   "Receive easy-to-follow meal plans and nutrition coaching that fits your lifestyle, not the other way around. Learn sustainable eating habits, meal prep strategies, and how to fuel your body for maximum performance."],
];

function ServiceCard({ Icon, title, desc, more, delay }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={delay}>
      <div className={`h-full bg-paper border p-8 md:p-10 transition-all duration-300 ${open ? "border-gold shadow-[0_30px_60px_-40px_rgba(45,45,45,.5)]" : "border-blush hover:border-gold hover:shadow-[0_30px_60px_-40px_rgba(45,45,45,.4)] hover:-translate-y-1"}`}>
        <div className={`h-14 w-14 flex items-center justify-center border transition-colors duration-300 ${open ? "bg-gold border-gold text-white" : "border-gold/40 text-gold"}`}>
          <Icon size={26} />
        </div>
        <h3 className="mt-6 font-serif text-[clamp(1.4rem,3vw,1.7rem)] text-ink leading-tight">{title}</h3>
        <p className="mt-3 font-sans text-body text-[0.97rem] leading-[1.8]">{desc}</p>

        {/* expanded content */}
        <div
          aria-hidden={!open}
          style={{
            maxHeight: open ? "260px" : "0px",
            opacity: open ? 1 : 0,
            overflow: "hidden",
            transition: "max-height 0.35s ease, opacity 0.28s ease",
          }}
        >
          <p className="mt-4 pt-4 border-t border-blush font-sans text-body text-[0.94rem] leading-[1.82]">{more}</p>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="mt-6 min-h-[44px] inline-flex items-center gap-2 font-sans text-[12px] tracking-[0.16em] uppercase text-gold hover:gap-3 transition-all duration-300 cursor-pointer bg-transparent border-0 p-0 focus:outline-none focus-visible:underline"
        >
          {open ? "Show Less" : "Learn More"}
          <span style={{ display: "inline-flex", transform: open ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}>
            <IconArrowRight size={15} />
          </span>
        </button>
      </div>
    </Reveal>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-blush/25">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div className="text-center max-w-[620px] mx-auto">
          <Reveal><Eyebrow center>What We Offer</Eyebrow></Reveal>
          <Reveal delay={80}><SectionTitle className="mt-6">Coaching, built around you</SectionTitle></Reveal>
          <Reveal delay={160}>
            <p className="mt-5 font-sans text-body text-[1.05rem] leading-relaxed">
              Three ways to train, each one shaped to meet you exactly where you are.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {SERVICES.map(([Icon, title, desc, more], i) => (
            <ServiceCard key={title} Icon={Icon} title={title} desc={desc} more={more} delay={i * 110} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== PRICING ===================== */
const TIERS = [
  ["Starter", "97", "For getting started with structure", ["Two 1-on-1 sessions monthly", "Custom workout plan", "Training app & tracking", "Email support"], false],
  ["Growth", "197", "Our most-loved coaching tier", ["Four 1-on-1 sessions monthly", "Personalized nutrition plan", "Weekly progress check-ins", "Priority messaging", "Monthly progress reviews"], true],
  ["Premium", "397", "Fully dedicated, high-touch coaching", ["Unlimited 1-on-1 sessions", "Complete nutrition coaching", "24/7 direct coach access", "Monthly body assessments", "Exclusive member workshops"], false],
];

function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div className="text-center max-w-[620px] mx-auto">
          <Reveal><Eyebrow center>Membership</Eyebrow></Reveal>
          <Reveal delay={80}><SectionTitle className="mt-6">Simple, honest pricing</SectionTitle></Reveal>
          <Reveal delay={160}>
            <p className="mt-5 font-sans text-body text-[1.05rem] leading-relaxed">
              Choose the level of support that fits your goals. Cancel or change anytime.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-7 items-center">
          {TIERS.map(([name, price, tagline, feats, popular], i) => (
            <Reveal key={name} delay={i * 110}>
              <div className={`relative h-full p-9 md:p-10 transition-all duration-300 ${popular
                ? "pricing-card-popular bg-ink text-paper md:scale-[1.05] shadow-[0_40px_80px_-40px_rgba(45,45,45,.7)]"
                : "pricing-card bg-paper border border-blush"}`}>
                {popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold text-white font-sans text-[11px] tracking-[0.18em] uppercase px-5 py-1.5">
                    Most Popular
                  </div>
                )}
                <h3 className={`font-serif text-[1.7rem] ${popular ? "text-paper" : "text-ink"}`}>{name}</h3>
                <p className={`mt-1 font-sans text-[13px] ${popular ? "text-paper/65" : "text-body/75"}`}>{tagline}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className={`font-serif text-[3.4rem] leading-none ${popular ? "text-paper" : "text-ink"}`}>${price}</span>
                  <span className={`font-sans text-[14px] mb-2 ${popular ? "text-paper/60" : "text-body/70"}`}>/month</span>
                </div>
                <div className={`my-7 h-px ${popular ? "bg-paper/15" : "bg-blush"}`}></div>
                <ul className="space-y-3.5">
                  {feats.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <IconCheck size={17} className={popular ? "text-gold mt-0.5 shrink-0" : "text-gold mt-0.5 shrink-0"} />
                      <span className={`font-sans text-[0.95rem] leading-snug ${popular ? "text-paper/85" : "text-body"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact"
                   className={`mt-9 flex items-center justify-center gap-2 font-sans text-[13px] tracking-[0.1em] uppercase px-6 py-4 transition-all duration-300 ${popular
                     ? "bg-rose text-white hover:bg-roseDk"
                     : "border border-ink/25 text-ink hover:bg-ink hover:text-paper hover:border-ink"}`}>
                  Choose {name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Hero, About, Services, Pricing });
