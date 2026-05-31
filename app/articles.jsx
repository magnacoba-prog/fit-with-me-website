const { useState, useEffect } = React;

/* ===================== ARTICLE DATA ===================== */
const ARTICLES = [
  {
    id: 1, category: "Strength",
    title: "5 Strength-Training Myths Holding Women Back",
    excerpt: "Lifting won't make you bulky — here's what the science actually says about building a lean, powerful body.",
    date: "May 12, 2025", author: "Coach Alicia Grant",
    image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "The biggest myth in women's fitness is that lifting heavy weights will make you 'bulky.' Building significant muscle mass requires a sustained calorie surplus, very high protein intake, years of dedicated programming, and often favorable genetics. For the vast majority of women, strength training produces a leaner, more defined physique — not a bigger one. What you'll actually gain is strength you'll feel in every part of your daily life.",
      "Another persistent myth is that cardio is more effective for fat loss than weight training. While cardio burns calories during the session, muscle tissue burns calories around the clock. Women who prioritize strength training tend to develop a higher resting metabolic rate over time. Combine this with the afterburn effect of heavy lifting, and resistance training becomes one of the most efficient tools for lasting body composition change.",
      "Finally, many women believe they need to train differently from men — lighter weights, higher reps, more 'toning.' This idea has no basis in exercise science. Your muscles respond to the same stimulus as anyone else's: progressive overload over time. Start with compound movements, add weight consistently, and trust the process."
    ]
  },
  {
    id: 2, category: "Nutrition",
    title: "How to Fuel Your Workouts Without Giving Up the Foods You Love",
    excerpt: "Sustainable eating beats restriction every time. A simple framework to start today.",
    date: "May 5, 2025", author: "Coach Dana Miles",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "The relationship between food and fitness doesn't have to be one of sacrifice. The most effective nutritional approach is one you can maintain long-term — and that means keeping the foods you love in your life. Instead of focusing on what to eliminate, shift your attention to what to add: more protein, more vegetables, more water. When you lead with additions, restrictions often take care of themselves.",
      "Timing matters more than most people realize. Eating a combination of protein and carbohydrates within two hours before a workout gives your body the fuel it needs to perform. After training, a protein-rich meal or snack supports muscle repair. You don't need to track every macro precisely — just be intentional about what surrounds your workouts, and give yourself flexibility everywhere else.",
      "The 80/20 principle is your permission slip to be human. If 80% of your meals are nutritious and support your goals, the other 20% — the birthday cake, the restaurant dinner, the late-night snack — won't derail your progress. What does derail progress is the all-or-nothing mentality that turns one indulgent meal into a week of giving up."
    ]
  },
  {
    id: 3, category: "Mindset",
    title: "Building a Fitness Routine That Survives a Busy Schedule",
    excerpt: "Consistency over intensity — how to train in 30 minutes and still see real results.",
    date: "April 28, 2025", author: "Coach Alicia Grant",
    image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "One of the most common things we hear from women is 'I just don't have time.' And it's often true — life is full. But here's the reframe: you don't need an hour at the gym five days a week to make meaningful progress. Research consistently shows that 20–30 minute sessions, done consistently over weeks and months, produce excellent results. The best program is the one you can actually do.",
      "Habit stacking is one of the most reliable ways to make fitness stick. Instead of carving out a completely new block of time, attach your workout to something you already do reliably. Train first thing in the morning before the day makes demands. Do a 20-minute session during your lunch break. When exercise is anchored to an existing habit, it stops requiring willpower and becomes part of the routine.",
      "Treat your training sessions like meetings with your most important client — yourself. Schedule them in your calendar, set a reminder, and protect that time as you would a work commitment. When something comes up, the question isn't whether to skip — it's how to move the session, even if it means a shorter version. A 10-minute workout on a hard day is infinitely better than zero."
    ]
  },
  {
    id: 4, category: "Recovery",
    title: "The Truth About Rest Days: Why Recovery Is Part of the Plan",
    excerpt: "Muscles grow during rest, not during lifting. Here's how to make your recovery work harder.",
    date: "April 21, 2025", author: "Coach Dana Miles",
    image: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "Your muscles don't actually grow in the gym. They grow in the hours and days after you train, during the repair process that rebuilds muscle fibers stronger than before. Skipping rest undermines the very process you're working so hard to initiate. There is no such thing as overtraining — only under-recovering.",
      "Active recovery is a powerful middle ground for days when complete rest feels counterproductive. A 20-minute walk, a yoga session, or gentle mobility work keeps blood flowing to sore muscles, accelerates nutrient delivery, and helps reduce DOMS. The key is keeping intensity low enough that your body can focus on repair, not performance.",
      "Sleep is the most underrated recovery tool in existence. During deep sleep, your body releases growth hormone — the primary driver of muscle repair and fat metabolism. Adults who sleep fewer than seven hours consistently show significantly reduced strength gains and higher injury rates. Before you optimize your nutrition or training, protect your sleep first."
    ]
  },
  {
    id: 5, category: "Strength",
    title: "Progressive Overload: The One Principle Every Woman Needs to Know",
    excerpt: "The single most important concept in strength training — and how to apply it without burning out.",
    date: "April 14, 2025", author: "Coach Alicia Grant",
    image: "https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "If you've been doing the same workout for months and wondering why results have stalled, progressive overload is your answer. Your body adapts to any stimulus and then stops responding to it. The solution is to consistently increase the demand you place on it over time — giving it a new challenge before full adaptation occurs.",
      "Progressive overload doesn't always mean lifting more weight. It can mean one more repetition with the same weight, completing the same workout in less time, reducing rest periods, adding a set, or simply improving movement quality. Any measurable increase in training demand counts. This is why tracking your workouts is non-negotiable — you can't progressively overload something you aren't measuring.",
      "A common mistake is trying to progress too quickly and burning out or getting injured. Sustainable progression looks like small increments over a long period. Adding 2.5kg to a lift every two weeks means adding over 60kg in a year. Compound that across all your lifts, and the transformation becomes remarkable. Slow, steady, consistent beats aggressive every single time."
    ]
  },
  {
    id: 6, category: "Nutrition",
    title: "Meal Prep Made Simple: 5 Strategies for Busy Women",
    excerpt: "Eat well all week without spending your entire Sunday in the kitchen.",
    date: "April 7, 2025", author: "Coach Dana Miles",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "Meal prep has a reputation for being time-consuming, but the version that actually works for busy women isn't about cooking 21 separate meals. It's about reducing daily decision fatigue and making the healthy choice the easy choice. The goal is to spend 60–90 minutes once or twice a week so that you're never more than a few minutes away from a nutritious meal.",
      "Start with protein. Cook a large batch of your protein of choice — chicken breast, ground turkey, hard-boiled eggs, canned fish, or tofu — at the beginning of the week. This single action gives you the foundation for dozens of quick meals: add it to a salad, wrap it in a tortilla, stir it into rice. Having ready-to-eat protein on hand is the single highest-impact nutritional habit you can build.",
      "Pre-cut your vegetables and build a simple snack station: a shelf in your fridge with pre-portioned nuts, cut fruit, yogurt, and boiled eggs. When hunger strikes, reaching for the already-prepared healthy option beats reaching for whatever is fastest. Preparation is arranging your environment so your future self makes better choices automatically."
    ]
  },
  {
    id: 7, category: "Strength",
    title: "From Zero to Strong: A Beginner's Guide to Weight Training",
    excerpt: "Just getting started? Here's the only beginner framework you'll ever need.",
    date: "March 31, 2025", author: "Coach Alicia Grant",
    image: "https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "Your body has seven fundamental movement patterns: squat, hinge, push, pull, carry, rotate, and brace. Build your training around these movements and you'll have a complete program that develops functional strength everywhere. You don't need dozens of exercises — you need to master these patterns and progressively overload them over time.",
      "In your first three months, form is everything. There is no weight heavy enough to justify poor movement mechanics. Start with a weight that feels almost too easy, focus entirely on moving well, and let weight increases happen naturally as your nervous system learns the patterns. A single perfect rep teaches your body more than ten sloppy ones.",
      "Three full-body sessions per week is the ideal starting frequency for beginners. This provides enough stimulus to drive consistent adaptation while allowing adequate recovery between sessions. A simple A/B alternating program — two to three compound movements per session — is all you need for the first six months. Resist the temptation to add more. Simplicity, consistency, and progressive overload are your entire program."
    ]
  },
  {
    id: 8, category: "Mindset",
    title: "Mindset Over Motivation: How to Stay Consistent When Life Gets Hard",
    excerpt: "Motivation is unreliable. Here's what actually keeps high-performing women showing up.",
    date: "March 24, 2025", author: "Coach Dana Miles",
    image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "Motivation is a feeling. And like all feelings, it comes and goes with your circumstances, your sleep, your stress levels, and variables you can't always control. Relying on motivation to drive your training means your consistency will be as unpredictable as your mood. The women who train consistently for years don't do it because they're always motivated — they've built systems that make showing up the default, not the exception.",
      "Identity-based habits are one of the most powerful tools in behavioral psychology. Instead of saying 'I'm trying to work out more,' say 'I'm someone who trains.' This subtle shift changes the narrative from striving toward a behavior to expressing an identity. When skipping a session means acting against who you are, the bar for justifying a skip gets much higher.",
      "Accept the imperfect session. There will be days when you get through your workout on four hours of sleep, still thinking about work stress, lifting weights that would embarrass your best-day self. Go anyway. Do the minimum effective dose. The value of those sessions isn't the physical output — it's maintaining the identity and the habit. The days you don't feel like training and train anyway are often the most important days of all."
    ]
  },
  {
    id: 9, category: "Nutrition",
    title: "Hydration and Performance: What You're Missing in Your Workout",
    excerpt: "Even mild dehydration reduces strength output. A simple protocol to fix it today.",
    date: "March 17, 2025", author: "Coach Dana Miles",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "Research shows that losing as little as 2% of your body weight in water can reduce strength output by up to 10% and impair cognitive function. By the time you feel thirsty, you're already dehydrated. Most active women operate in a state of mild, chronic dehydration — and attribute the resulting fatigue, headaches, and poor performance to lack of sleep or stress. The fix is simpler than almost anything else in fitness.",
      "A basic hydration protocol: drink 500ml of water within 30 minutes of waking up to replenish what's lost overnight. Carry a water bottle and refill it consistently throughout the day. For sessions lasting longer than 45–60 minutes, especially in heat or when sweating heavily, electrolytes matter as much as plain water. Sodium, potassium, and magnesium all play roles in muscle contraction and recovery.",
      "A reasonable daily target is half your bodyweight in ounces, adjusted upward on training days and in warm weather. Pay attention to urine color — pale yellow indicates good hydration. Don't overcomplicate it. Consistent, simple habits around hydration have a disproportionately large impact on how you feel and perform every single day."
    ]
  },
  {
    id: 10, category: "Training",
    title: "HIIT vs. Steady-State Cardio: Which Is Right for You?",
    excerpt: "The answer isn't one or the other. Here's how to use both intelligently.",
    date: "March 10, 2025", author: "Coach Alicia Grant",
    image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "High-intensity interval training produces an elevated metabolic rate that persists for hours after training ends. In 20–30 minutes, you can accomplish cardiovascular adaptations that might take twice as long with steady-state cardio. For women with limited time and goals around body composition, HIIT is a genuinely powerful tool backed by strong research.",
      "Steady-state cardio gets undervalued in the age of HIIT. For developing aerobic base fitness, supporting recovery, and creating a calorie deficit without additional recovery stress, low-to-moderate intensity cardio has significant advantages. It also tends to be more sustainable — a walk outside, a bike ride, a swim — activities that don't feel like exercise and can be done indefinitely. For women managing high stress loads, steady-state is often better because it doesn't add to the physiological burden.",
      "The intelligent answer is to use both. Two to three HIIT sessions per week for metabolic benefits; two to three steady-state sessions per week for aerobic base and active recovery. Total weekly cardio should complement your strength training, not compete with it. If you're strength training three times per week, an additional three cardio sessions is typically sufficient."
    ]
  },
  {
    id: 11, category: "Recovery",
    title: "Sleep and Strength: The Recovery Secret Nobody Talks About",
    excerpt: "Growth hormone, muscle repair, performance — they all happen in your sleep.",
    date: "March 3, 2025", author: "Coach Dana Miles",
    image: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "The most important thing you can do for your athletic performance tonight doesn't happen in the gym. During deep sleep, your pituitary gland releases the majority of your daily growth hormone — the primary driver of muscle tissue repair, fat metabolism, and cellular recovery. Sleep isn't passive. It's the most active recovery process your body runs, and nothing can replace it.",
      "Sleep deprivation has an immediate and significant impact on performance. Sleeping fewer than seven hours consistently results in reduced strength, slower reaction time, and lower pain tolerance. For women focused on body composition, sleep deprivation elevates cortisol and reduces leptin — creating a biochemical environment that promotes fat storage and increases appetite for high-calorie foods. No supplement addresses this.",
      "Protect your sleep environment: dark, cool, quiet. Set a consistent sleep and wake time even on weekends. Limit screens in the hour before bed and avoid intense training within three hours of sleep. Before you optimize any other part of your health program, make sure you're protecting your sleep. If you're not recovering well — look here first. It's almost always part of the answer."
    ]
  },
  {
    id: 12, category: "Mindset",
    title: "Setting Fitness Goals That Stick: A Framework for Women Who Mean Business",
    excerpt: "Outcome goals vs. process goals — and how the right combination changes everything.",
    date: "February 24, 2025", author: "Coach Alicia Grant",
    image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=800",
    content: [
      "Most fitness goals fail not because the person isn't committed enough, but because the goal itself is poorly designed. 'Lose 20 pounds' is an outcome goal — it describes a desired end state. 'Attend three training sessions per week' is a process goal — it describes a behavior. Outcome goals are motivating but uncontrollable. Process goals are fully within your control and reliably lead to outcomes when executed consistently.",
      "The most effective framework combines both: a clear, meaningful outcome goal that provides direction, supported by specific, measurable process goals that create the daily behaviors. Your outcome goal might be 'deadlift my bodyweight' or 'feel strong and energized every day.' Your process goals support it: train three times per week, eat protein at every meal, sleep seven hours. When you focus on process, outcomes tend to follow.",
      "Review your goals every 90 days. Life changes, circumstances change, and the goal that made sense in January may need adjustment in April. Regular review prevents you from pursuing outdated targets and lets you celebrate incremental progress rather than waiting for a distant finish line. Progress is already happening. Build a system that lets you see it."
    ]
  },
];

/* ===================== ARTICLE MODAL ===================== */
const CAT_COLOR = { Strength:"#D4652F", Nutrition:"#C72C48", Mindset:"#6B4423", Recovery:"#D4652F", Training:"#D4652F" };

function ArticleModal({ article, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const cc = CAT_COLOR[article.category] || "#D4652F";

  return ReactDOM.createPortal(
    <div
      role="dialog" aria-modal="true" aria-label={article.title}
      className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto"
      style={{ background:"rgba(26,26,26,.75)", backdropFilter:"blur(5px)", animation:"modalFadeIn .28s ease" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <style>{`
        @keyframes modalFadeIn{from{opacity:0}to{opacity:1}}
        @keyframes modalSlideUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
      `}</style>

      <div className="relative bg-paper w-full max-w-[760px] mx-3 md:mx-auto my-6 md:my-14 shadow-2xl"
           style={{ animation:"modalSlideUp .3s ease" }}>
        {/* close */}
        <button onClick={onClose} aria-label="Close"
                className="absolute top-3 right-3 z-20 h-11 w-11 flex items-center justify-center bg-paper/90 backdrop-blur-sm text-ink hover:bg-ink hover:text-paper transition-colors duration-200 shadow-sm">
          <IconX size={20} />
        </button>

        {/* hero image */}
        <img src={article.image} alt={article.title}
             className="w-full h-[200px] md:h-[300px] object-cover" />

        {/* body */}
        <div className="px-7 md:px-12 py-8 md:py-11">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
            <span className="font-sans text-[11px] tracking-[0.24em] uppercase font-medium" style={{ color: cc }}>
              {article.category}
            </span>
            <span className="h-px w-5 bg-blush"></span>
            <span className="font-sans text-[12px] text-body/55">{article.date}</span>
            <span className="h-px w-5 bg-blush"></span>
            <span className="font-sans text-[12px] text-body/55">By {article.author}</span>
          </div>

          <h2 className="font-serif font-light text-ink text-[clamp(1.6rem,3.5vw,2.5rem)] leading-[1.1] tracking-[-0.01em]">
            {article.title}
          </h2>

          <div className="my-7 h-px bg-blush"></div>

          <div className="space-y-6">
            {article.content.map((para, i) => (
              <p key={i} className="font-sans text-body text-[1rem] leading-[1.9]">{para}</p>
            ))}
          </div>

          <div className="mt-10 pt-7 border-t border-blush flex items-center justify-between flex-wrap gap-3">
            <span className="font-sans text-[11px] tracking-[0.1em] uppercase text-body/40">Fit With Me Journal</span>
            <button onClick={onClose}
                    className="inline-flex items-center gap-2 font-sans text-[12px] tracking-[0.14em] uppercase text-gold hover:gap-3 transition-all">
              Close article <IconX size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

Object.assign(window, { ARTICLES, ArticleModal });
