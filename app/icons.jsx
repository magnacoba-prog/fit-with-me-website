/* Lucide-style inline SVG icons — stroke uses currentColor */
const Svg = ({ children, size = 24, fill = "none", stroke = 2, cls = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
       fill={fill} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round"
       strokeLinejoin="round" className={cls} aria-hidden="true">
    {children}
  </svg>
);

const Dumbbell = (p) => (<Svg {...p}><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/></Svg>);
const Sparkle  = (p) => (<Svg {...p}><path d="M12 3v3"/><path d="M12 18v3"/><path d="M3 12h3"/><path d="M18 12h3"/><path d="m5.6 5.6 2.1 2.1"/><path d="m16.3 16.3 2.1 2.1"/><path d="m18.4 5.6-2.1 2.1"/><path d="m7.7 16.3-2.1 2.1"/></Svg>);
const Apple    = (p) => (<Svg {...p}><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></Svg>);
const Star     = (p) => (<Svg fill="currentColor" {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></Svg>);
const Check    = (p) => (<Svg {...p}><polyline points="20 6 9 17 4 12"/></Svg>);
const ArrowRight = (p) => (<Svg {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></Svg>);
const Plus     = (p) => (<Svg {...p}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></Svg>);
const Minus    = (p) => (<Svg {...p}><line x1="5" y1="12" x2="19" y2="12"/></Svg>);
const Clock    = (p) => (<Svg {...p}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></Svg>);
const MapPin   = (p) => (<Svg {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></Svg>);
const Quote    = (p) => (<Svg fill="currentColor" stroke={0} {...p}><path d="M9.5 6C6.5 6 4 8.5 4 11.5V18h6v-6H7.5c0-1.7 1.3-3 2-3.5L9.5 6Zm10 0c-3 0-5.5 2.5-5.5 5.5V18h6v-6h-2.5c0-1.7 1.3-3 2-3.5L19.5 6Z"/></Svg>);
const Menu     = (p) => (<Svg {...p}><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></Svg>);
const X        = (p) => (<Svg {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></Svg>);
const Mail     = (p) => (<Svg {...p}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></Svg>);
const Instagram= (p) => (<Svg {...p}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></Svg>);
const Linkedin = (p) => (<Svg {...p}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></Svg>);
const Pinterest= (p) => (<Svg {...p}><circle cx="12" cy="12" r="10"/><path d="M8.5 18c1-3 1.7-5.4 2-6.6"/><path d="M9.4 11.2c-.2-.8 0-1.9.7-2.6.9-.9 2.4-1.1 3.5-.4 1.4.9 1.4 3 .6 4.4-.7 1.2-2.2 1.7-3.3 1.1"/></Svg>);
const CheckCircle = (p) => (<Svg {...p}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></Svg>);

Object.assign(window, {
  IconDumbbell: Dumbbell, IconSparkle: Sparkle, IconApple: Apple, IconStar: Star,
  IconCheck: Check, IconArrowRight: ArrowRight, IconPlus: Plus, IconMinus: Minus,
  IconClock: Clock, IconMapPin: MapPin, IconQuote: Quote, IconMenu: Menu, IconX: X,
  IconMail: Mail, IconInstagram: Instagram, IconLinkedin: Linkedin, IconPinterest: Pinterest,
  IconCheckCircle: CheckCircle,
});
