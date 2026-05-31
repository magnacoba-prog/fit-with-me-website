/* ---------- Reveal: fade-up on scroll via IntersectionObserver ---------- */
const { useState, useEffect, useRef, useCallback } = React;

function Reveal({ children, delay = 0, y = 26, as = "div", className = "", ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {if (e.isIntersecting) {setShown(true);io.disconnect();}},
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : `translateY(${y}px)`,
        transition: "opacity .8s cubic-bezier(.22,.61,.36,1), transform .8s cubic-bezier(.22,.61,.36,1)",
        transitionDelay: `${delay}ms`,
        willChange: "opacity, transform"
      }}
      {...rest}>
      
      {children}
    </Tag>);

}

/* ---------- small shared bits ---------- */
function Eyebrow({ children, center }) {
  return (
    <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
      <span className="h-px w-8 bg-gold/70"></span>
      <span className="font-sans text-[12px] tracking-[0.28em] uppercase text-gold">{children}</span>
      <span className="h-px w-8 bg-gold/70"></span>
    </div>);

}

function SectionTitle({ children, className = "" }) {
  return (
    <h2 className={`font-serif font-light text-ink text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.08] tracking-[-0.01em] ${className}`}>
      {children}
    </h2>);

}

function Button({ children, href = "#", primary, className = "", ...rest }) {
  const base = "inline-flex items-center justify-center gap-2 font-sans text-[14px] tracking-[0.08em] uppercase px-8 py-4 transition-all duration-300 cursor-pointer";
  const look = primary ?
  "bg-rose text-white hover:bg-roseDk hover:shadow-[0_14px_30px_-12px_rgba(199,44,72,.55)]" :
  "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper";
  return (
    <a href={href} className={`${base} ${look} ${className}`} {...rest} style={{ backgroundColor: "rgb(255, 255, 255)", color: "rgb(199, 44, 72)" }}>{children}</a>);

}

/* ---------- Header ---------- */
const NAV = [
["About", "#about"], ["Services", "#services"], ["Pricing", "#pricing"],
["Stories", "#testimonials"], ["Journal", "#blog"], ["Contact", "#contact"]];


function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  /* scroll → solid header */
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* active section via IntersectionObserver — re-attaches on page switches */
  useEffect(() => {
    const sectionIds = NAV.map(([_, href]) => href.slice(1));
    let io = null;

    const setup = () => {
      if (io) io.disconnect();
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActive("#" + e.target.id);
          });
        },
        { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
      );
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      });
    };

    setup();
    // Re-attach after hash changes (e.g. navigating back from /journal)
    const onHash = () => setTimeout(setup, 120);
    window.addEventListener("hashchange", onHash);
    return () => {
      if (io) io.disconnect();
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const textColor = solid ? "text-ink" : "text-white";

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${solid ? "bg-paper/92 backdrop-blur-md shadow-[0_1px_0_rgba(45,45,45,.06),0_18px_40px_-30px_rgba(45,45,45,.4)]" : "bg-transparent"}`}>
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div className="flex items-center justify-between h-[78px]">
          <a href="#top" className={`font-serif text-[26px] leading-none tracking-[0.02em] ${textColor} transition-colors duration-500`}>
            Fit With Me
          </a>
          <nav className="hidden lg:flex items-center gap-9">
            {NAV.map(([label, href]) => {
              const isActive = active === href;
              return (
                <a key={href} href={href}
                className={`font-sans text-[13px] tracking-[0.12em] uppercase ${textColor} relative transition-colors duration-500 group`}>
                  {label}
                  <span
                    className="absolute left-0 bg-gold transition-all duration-300"
                    style={{
                      bottom: "-5px",
                      height: "2.5px",
                      width: isActive ? "100%" : "0%",
                      opacity: isActive ? 1 : undefined
                    }}
                    aria-hidden="true">
                  </span>
                  {/* hover underline (only shown when not active) */}
                  {!isActive &&
                  <span className="absolute left-0 h-[2.5px] w-0 bg-gold/60 transition-all duration-300 group-hover:w-full"
                  style={{ bottom: "-5px" }} aria-hidden="true"></span>
                  }
                </a>);

            })}
          </nav>
          <a href="#contact" className="hidden lg:inline-flex items-center gap-2 bg-rose text-white font-sans text-[12px] tracking-[0.1em] uppercase px-6 py-3 hover:bg-roseDk transition-colors duration-300">
            Get Started
          </a>
          <button className={`lg:hidden ${textColor}`} onClick={() => setOpen(true)} aria-label="Open menu">
            <IconMenu size={26} />
          </button>
        </div>
      </div>

      {/* mobile drawer */}
      <div className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)}></div>
        <div className={`absolute right-0 top-0 h-full w-[78%] max-w-[340px] bg-paper px-8 py-7 shadow-2xl transition-transform duration-400 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between mb-10">
            <span className="font-serif text-[22px] text-ink">Fit With Me</span>
            <button onClick={() => setOpen(false)} className="text-ink" aria-label="Close menu"><IconX size={24} /></button>
          </div>
          <nav className="flex flex-col gap-6">
            {NAV.map(([label, href]) => {
              const isActive = active === href;
              return (
                <a key={href} href={href} onClick={() => setOpen(false)}
                className="font-serif text-[26px] transition-colors relative pl-4"
                style={{ color: isActive ? "#D4652F" : "#1A1A1A" }}>
                  {isActive &&
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-[70%] w-[2.5px] bg-gold rounded-full"></span>
                  }
                  {label}
                </a>);

            })}
          </nav>
          <a href="#contact" onClick={() => setOpen(false)}
          className="mt-10 inline-flex items-center gap-2 bg-rose text-white font-sans text-[13px] tracking-[0.1em] uppercase px-7 py-4">
            Get Started <IconArrowRight size={16} />
          </a>
        </div>
      </div>
    </header>);

}

Object.assign(window, { Reveal, Eyebrow, SectionTitle, Button, Header });