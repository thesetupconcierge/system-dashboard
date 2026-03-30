// ============================================================
// SYSTEM DASHBOARD — data.js
// Laws Library, Quote Banks, State Model, Pricing OS Seeds
// ============================================================

// ── LAWS LIBRARY ──────────────────────────────────────────────
const LAWS_LIBRARY = [
  {
    id: 'polarity',
    title: 'Polarity',
    category: 'Structure',
    essence: 'Every force has an opposite. Tension between poles creates movement and meaning.',
    explanation: 'Nothing exists without its counterpart. Light requires dark. Growth requires discomfort. Confidence requires doubt overcome. The operator who understands polarity stops fighting opposition and starts using it as fuel. The tension between where you are and where you want to be is not a problem — it is the engine.',
    whyItMatters: 'Without understanding polarity, you waste energy fighting natural tension instead of channeling it. Every frustration contains its own solution on the opposite end.',
    shadowExpression: 'Getting stuck in one pole — all planning, no action. All confidence, no humility. All output, no rest.',
    healthyExpression: 'Holding both poles consciously. Working hard AND resting deliberately. Being confident AND open to correction.',
    warningSigns: ['Feeling stuck in extremes', 'Demonizing the opposite of what you value', 'Burnout from refusing to rest', 'Paralysis from refusing to act'],
    diagnosticQuestions: ['What opposite am I avoiding?', 'Where am I stuck in one pole?', 'What would happen if I honored both sides?', 'What tension am I trying to eliminate that I should be using?'],
    examples: {
      physical: ['Muscles grow through tension and recovery cycles', 'Breath requires both inhale and exhale'],
      mental: ['Creativity needs both structured planning and unstructured exploration', 'Focus requires balancing depth with periodic breaks'],
      social: ['Healthy relationships balance independence and connection', 'Leadership requires both assertiveness and listening'],
      business: ['Revenue requires both sales (output) and product improvement (input)', 'Growth requires both risk-taking and risk-management'],
      spiritual: ['Inner peace comes from accepting both joy and suffering', 'Purpose requires both ambition and surrender']
    },
    dailyApplications: ['Identify one area where you are stuck in a single pole', 'Create space for the opposite of your default tendency', 'Notice where tension is actually productive'],
    nightlyReflections: ['Where did I honor both sides of a tension today?', 'Where did I fight against a natural polarity?'],
    quotes: ['The opposite of a great truth is also true.', 'Tension is not a problem to solve. It is a force to channel.', 'What you resist persists. What you integrate transforms.'],
    relatedLaws: ['rhythm', 'tradeoff', 'feedback']
  },
  {
    id: 'rhythm',
    title: 'Rhythm',
    category: 'Structure',
    essence: 'Everything moves in cycles. Mastery comes from reading the cycle, not fighting it.',
    explanation: 'Nothing stays constant. Energy rises and falls. Markets expand and contract. Motivation surges and fades. The operator who understands rhythm does not panic during dips or become reckless during peaks. They build systems that account for cycles.',
    whyItMatters: 'Without rhythm awareness, you interpret natural dips as failure and natural peaks as permanent. Both illusions lead to poor decisions.',
    shadowExpression: 'Ignoring cycles — pushing through fatigue, overspending during booms, quitting during natural dips.',
    healthyExpression: 'Designing systems that work across cycles. Saving during peaks. Resting during recovery phases.',
    warningSigns: ['Interpreting a normal dip as a personal failure', 'Overcommitting during high-energy phases', 'No recovery periods built into routines'],
    diagnosticQuestions: ['What cycle am I in right now?', 'Am I making permanent decisions based on temporary conditions?', 'Have I built recovery into my system?'],
    examples: {
      physical: ['Circadian rhythms govern peak performance times', 'Seasonal energy shifts affect output naturally'],
      mental: ['Creative blocks are natural valleys between productive peaks', 'Learning follows bursts of insight and plateaus of integration'],
      social: ['Relationships have seasons of closeness and independence', 'Social energy fluctuates and requires recharge'],
      business: ['Revenue has seasonal patterns that should inform planning', 'Client demand ebbs and flows predictably'],
      spiritual: ['Spiritual practice alternates between clarity and confusion', 'Faith deepens through cycles of doubt and certainty']
    },
    dailyApplications: ['Notice your energy cycle today and work with it', 'Schedule demanding work during your peak hours', 'Accept low-energy phases without judgment'],
    nightlyReflections: ['Did I work with my natural rhythm today or against it?', 'Where did I push when I should have rested?'],
    quotes: ['The tide always turns. The question is whether you planned for it.', 'Rhythm is not about speed. It is about timing.', 'The operator who understands seasons is never surprised.'],
    relatedLaws: ['polarity', 'entropy', 'adaptation']
  },
  {
    id: 'feedback',
    title: 'Feedback',
    category: 'Reality',
    essence: 'Every system talks back. The operator who listens, adapts. The one who ignores, drifts.',
    explanation: 'Feedback is reality communicating with you. Revenue is feedback. Fatigue is feedback. A client ghosting you is feedback. Repeated frustration is feedback. The system is always sending signals. Most people ignore them because the truth requires adjustment. The operator reads feedback without emotional distortion and recalibrates.',
    whyItMatters: 'Without feedback loops, you operate blindly. You repeat mistakes, miss opportunities, and drift from your targets without knowing why.',
    shadowExpression: 'Ignoring signals. Blaming external factors. Collecting data without acting on it.',
    healthyExpression: 'Actively seeking honest input. Measuring what matters. Adjusting quickly without ego resistance.',
    warningSigns: ['Same problems recurring', 'Avoiding metrics or reviews', 'Blaming others for repeated outcomes', 'Feeling surprised by predictable results'],
    diagnosticQuestions: ['What is reality telling me that I am not hearing?', 'What feedback am I ignoring because it is uncomfortable?', 'Where is the signal strongest right now?'],
    examples: {
      physical: ['Pain signals injury before it becomes serious', 'Weight is feedback on nutrition and activity systems'],
      mental: ['Confusion signals a gap in understanding', 'Boredom signals misalignment with purpose'],
      social: ['People pulling away signals something needs attention', 'Repeated conflict patterns reveal unresolved dynamics'],
      business: ['Low conversion rates signal offer or messaging problems', 'Client complaints reveal process gaps'],
      spiritual: ['Inner restlessness signals misalignment with values', 'Peace after decisions signals alignment']
    },
    dailyApplications: ['Identify one signal you have been ignoring', 'Ask: what is this result trying to tell me?', 'Track one metric honestly today'],
    nightlyReflections: ['What feedback did I receive today?', 'Did I act on it or rationalize it away?'],
    quotes: ['No input means no output.', 'Feedback is not criticism. It is data.', 'If you can track it, you can improve it.', 'The system always tells the truth. The question is whether you listen.'],
    relatedLaws: ['compounding', 'delay', 'entropy']
  },
  {
    id: 'compounding',
    title: 'Compounding',
    category: 'Leverage',
    essence: 'Small consistent inputs create disproportionate long-term results.',
    explanation: 'Compounding is the most powerful force in business, health, knowledge, and relationships. It works invisibly. One outreach attempt is nothing. Five hundred is a pipeline. One captured idea is a note. A thousand is a knowledge system. The operator understands that daily consistency matters more than occasional intensity.',
    whyItMatters: 'Without compounding awareness, you chase quick wins and abandon slow-building systems. You restart instead of continuing.',
    shadowExpression: 'Expecting immediate ROI. Abandoning systems before they compound. Confusing motion with accumulation.',
    healthyExpression: 'Trusting the process. Measuring cumulative progress. Protecting daily inputs even when they feel small.',
    warningSigns: ['Restarting systems frequently', 'Measuring daily instead of cumulative', 'Impatience with proven processes', 'Chasing novelty over consistency'],
    diagnosticQuestions: ['What am I building that compounds?', 'What am I doing daily that will matter in 6 months?', 'Where am I restarting when I should be continuing?'],
    examples: {
      physical: ['Daily exercise creates exponentially better health over years', 'Small nutritional improvements compound into transformation'],
      mental: ['Daily reading compounds into deep expertise', 'Consistent journaling reveals patterns invisible day-to-day'],
      social: ['Regular genuine outreach builds a powerful network', 'Consistent reliability compounds into deep trust'],
      business: ['Daily outreach compounds into a full pipeline', 'Content creation compounds into authority over time'],
      spiritual: ['Daily practice deepens presence and clarity over months', 'Small acts of discipline compound into character']
    },
    dailyApplications: ['Do the small thing that compounds today', 'Protect your daily inputs even when they feel insignificant', 'Measure weekly and monthly, not just daily'],
    nightlyReflections: ['What did I compound today?', 'Did I protect my daily inputs or skip them?'],
    quotes: ['Small, consistent execution beats emotional bursts every time.', 'The invisible work is the real work.', 'Every action should echo beyond itself.', 'What repeats becomes real.'],
    relatedLaws: ['delay', 'rhythm', 'thresholds']
  },
  {
    id: 'emergence',
    title: 'Emergence',
    category: 'Leverage',
    essence: 'Complex outcomes arise from simple rules followed consistently.',
    explanation: 'Emergence is what happens when simple components interact and produce results that no single component could create alone. A business is not one action — it is the emergent result of pricing, delivery, outreach, reputation, and timing interacting. The operator designs simple rules and lets emergence do the heavy lifting.',
    whyItMatters: 'Without emergence thinking, you try to control every outcome directly. You micromanage instead of designing systems that produce outcomes naturally.',
    shadowExpression: 'Over-engineering. Trying to control outcomes directly. Adding complexity instead of refining simple rules.',
    healthyExpression: 'Setting clear simple rules. Trusting the system to produce emergent results. Observing and adjusting gently.',
    warningSigns: ['Over-managing every detail', 'Systems too complex to explain simply', 'Results that feel forced rather than natural'],
    diagnosticQuestions: ['What simple rules would produce the complex result I want?', 'Where am I over-engineering?', 'What would emerge if I simplified?'],
    examples: {
      physical: ['Complex organism health emerges from simple habits: sleep, move, eat, hydrate', 'Athletic skill emerges from repeating fundamental drills'],
      mental: ['Wisdom emerges from consistent observation and reflection', 'Creativity emerges from diverse inputs meeting focused output'],
      social: ['Culture emerges from repeated interactions and shared norms', 'Reputation emerges from consistent behavior over time'],
      business: ['Brand identity emerges from consistent delivery and messaging', 'Market position emerges from disciplined niche focus'],
      spiritual: ['Inner peace emerges from daily practices, not single breakthroughs', 'Purpose clarity emerges from aligned action over time']
    },
    dailyApplications: ['Identify one area where you are overcomplicating', 'Define simple rules and trust the emergent result', 'Notice what is emerging naturally from your current systems'],
    nightlyReflections: ['What emerged today from my existing systems?', 'Where did I over-control instead of letting the system work?'],
    quotes: ['Every system is perfectly designed to produce what it keeps producing.', 'Complexity follows simplicity. Not the other way around.', 'Design the rules. Let the results emerge.'],
    relatedLaws: ['compounding', 'fractals', 'constraint']
  },
  {
    id: 'fractals',
    title: 'Fractals / Self-Similarity',
    category: 'Structure',
    essence: 'Small patterns repeat at every scale. How you do one thing reveals how you do everything.',
    explanation: 'The way you handle a small frustration reveals how you handle a large crisis. The way you structure one project reveals how you structure your business. Patterns repeat across scales — personal habits mirror business habits mirror relationship habits. The operator who fixes the small pattern automatically fixes the large one.',
    whyItMatters: 'Without fractal awareness, you treat symptoms at one scale while the root pattern repeats everywhere else.',
    shadowExpression: 'Ignoring small dysfunctions because they seem minor. Fixing surface problems while root patterns persist.',
    healthyExpression: 'Recognizing that small improvements ripple upward. Fixing root patterns at the smallest scale.',
    warningSigns: ['Same type of problem appearing in different life areas', 'Fixing big problems while ignoring identical small ones', 'Patterns that mirror across work, health, and relationships'],
    diagnosticQuestions: ['Where else does this same pattern show up?', 'What does my smallest habit reveal about my largest ambition?', 'If I fixed this at the small scale, what would change at the large scale?'],
    examples: {
      physical: ['Morning routine quality predicts daily performance quality', 'How you warm up reveals how you approach preparation in general'],
      mental: ['How you handle a minor frustration mirrors how you handle major setbacks', 'Study habits mirror work habits'],
      social: ['How you treat strangers mirrors how you treat partners under pressure', 'Small communication patterns create large relationship dynamics'],
      business: ['How you handle one client reveals your entire service model', 'Email response patterns mirror overall reliability'],
      spiritual: ['How you handle silence mirrors how you handle uncertainty', 'Daily practice quality mirrors life-purpose clarity']
    },
    dailyApplications: ['Notice one small pattern and trace it upward to larger areas', 'Fix one small dysfunction and watch for ripple effects', 'Ask: how does this small behavior mirror my larger systems?'],
    nightlyReflections: ['What small pattern did I notice today?', 'What did my smallest actions reveal about my identity?'],
    quotes: ['Small patterns become large consequences.', 'How you do anything is how you do everything.', 'Fix the fractal at the root and the whole system improves.'],
    relatedLaws: ['emergence', 'identity', 'feedback']
  },
  {
    id: 'tradeoff',
    title: 'Tradeoff / Conservation',
    category: 'Reality',
    essence: 'Every gain has a cost. Every choice excludes alternatives. Nothing is free.',
    explanation: 'Resources — time, energy, money, attention — are finite. Saying yes to one thing means saying no to everything else. The operator who understands tradeoffs makes deliberate choices instead of accumulating commitments. They protect their highest-leverage activities by consciously sacrificing lower-value ones.',
    whyItMatters: 'Without tradeoff awareness, you overcommit, spread thin, and dilute your highest-impact work with noise.',
    shadowExpression: 'Trying to do everything. Refusing to sacrifice anything. Pretending there are no costs.',
    healthyExpression: 'Making conscious tradeoffs. Protecting priority areas by deliberately cutting others. Accepting costs without resentment.',
    warningSigns: ['Chronic overcommitment', 'Saying yes to everything', 'Feeling spread thin constantly', 'No clear priorities'],
    diagnosticQuestions: ['What am I paying for this choice?', 'What am I giving up by saying yes here?', 'Is this the highest-leverage use of my limited resource?'],
    examples: {
      physical: ['Training one skill means less time for another', 'Sleep traded for productivity eventually costs both'],
      mental: ['Deep focus on one subject means others receive surface attention', 'Multi-tasking degrades quality across all tasks'],
      social: ['Deep relationships require time that cannot also go to breadth', 'Every commitment to one group is time away from another'],
      business: ['Every client served is capacity unavailable for another', 'Low-price clients consume time that could serve high-value ones'],
      spiritual: ['Growth in one area often requires letting go in another', 'Depth requires sacrificing breadth']
    },
    dailyApplications: ['Before saying yes, ask what you are saying no to', 'Identify your lowest-value commitment and cut it', 'Protect your top 3 priorities by sacrificing everything else'],
    nightlyReflections: ['What tradeoff did I make today?', 'Was it the right one?'],
    quotes: ['Every yes is a no to something else.', 'The operator who tries to do everything builds nothing.', 'Sacrifice is not loss. It is precision.'],
    relatedLaws: ['constraint', 'sacrifice', 'polarity']
  },
  {
    id: 'entropy',
    title: 'Entropy',
    category: 'Reality',
    essence: 'Without maintenance, every system decays. Order requires continuous energy.',
    explanation: 'Left unattended, everything moves toward disorder. Relationships fade. Skills rust. Systems break. Processes drift. The operator understands that maintenance is not weakness — it is the cost of keeping a system alive. What is not maintained will drift.',
    whyItMatters: 'Without entropy awareness, you build systems and assume they will sustain themselves. They will not. Decay is the default state.',
    shadowExpression: 'Neglecting maintenance. Building without sustaining. Assuming past effort guarantees future results.',
    healthyExpression: 'Building maintenance into every system. Regular review and upkeep. Accepting entropy as natural and planning for it.',
    warningSigns: ['Systems slowly degrading without attention', 'Skills fading from disuse', 'Relationships cooling from neglect', 'Processes drifting from their original intent'],
    diagnosticQuestions: ['What have I built that I am no longer maintaining?', 'Where is decay happening that I am ignoring?', 'What system needs a maintenance cycle right now?'],
    examples: {
      physical: ['Fitness degrades within weeks without consistent training', 'Equipment breaks down without regular maintenance'],
      mental: ['Knowledge fades without review and application', 'Mental sharpness requires continuous challenge'],
      social: ['Relationships weaken without regular investment', 'Trust erodes without consistent follow-through'],
      business: ['Client relationships decay without proactive outreach', 'Brand reputation fades without consistent visibility'],
      spiritual: ['Practice depth erodes without consistency', 'Purpose clarity fades without regular reflection']
    },
    dailyApplications: ['Maintain one system that has been neglected', 'Review something you built and check for drift', 'Protect maintenance time in your schedule'],
    nightlyReflections: ['What did I maintain today?', 'What is drifting that needs attention?'],
    quotes: ['What is not maintained will drift.', 'Order is expensive. Chaos is free.', 'Maintenance is not a sign of weakness. It is the cost of having something worth keeping.'],
    relatedLaws: ['rhythm', 'feedback', 'compounding']
  },
  {
    id: 'adaptation',
    title: 'Adaptation',
    category: 'Execution',
    essence: 'Survival belongs to whoever adjusts fastest without losing core identity.',
    explanation: 'The environment changes. Markets shift. Relationships evolve. The operator who survives is not the strongest or smartest — it is the one who adapts fastest while retaining core identity. Adaptation is not compromise. It is strategic flexibility around an unchanging center.',
    whyItMatters: 'Without adaptation, you become rigid. Rigidity breaks under pressure. Flexibility without identity becomes drift. The balance is strategic.',
    shadowExpression: 'Rigidity disguised as discipline. Or constant pivoting disguised as flexibility.',
    healthyExpression: 'Adjusting methods and tactics while maintaining core identity and strategic direction.',
    warningSigns: ['Refusing to change approach despite poor results', 'Changing direction so often that nothing accumulates', 'Confusing stubbornness with discipline'],
    diagnosticQuestions: ['Am I adapting or drifting?', 'What should change and what must stay the same?', 'Am I flexible in method but firm in identity?'],
    examples: {
      physical: ['The body adapts to training stress through progressive overload', 'Injuries require temporary adaptation of training methods'],
      mental: ['Learning styles should adapt to the subject matter', 'Problem-solving requires adapting approach when the first attempt fails'],
      social: ['Relationships require adapting communication styles', 'Leadership style should adapt to team needs without losing authority'],
      business: ['Pricing and packaging should adapt to market feedback', 'Delivery methods adapt but quality standards hold firm'],
      spiritual: ['Practice adapts to life seasons without abandoning core discipline', 'Faith deepens by adapting interpretation while maintaining principle']
    },
    dailyApplications: ['Identify one thing that needs to change and one thing that must not', 'Adapt your approach to a challenge without abandoning your standard', 'Ask: am I being rigid where I should be flexible?'],
    nightlyReflections: ['Where did I adapt well today?', 'Where was I rigid when flexibility would have served better?'],
    quotes: ['Adapt the method. Protect the mission.', 'Rigidity breaks. Flexibility without center drifts.', 'The operator survives by adjusting faster, not by holding tighter.'],
    relatedLaws: ['feedback', 'identity', 'environment']
  },
  {
    id: 'thresholds',
    title: 'Thresholds / Phase Change',
    category: 'Leverage',
    essence: 'Gradual inputs create sudden shifts. Breakthroughs happen at the tipping point, not proportionally.',
    explanation: 'Water does not get slightly more warm and slightly more gaseous. It heats gradually, then suddenly boils. Business works the same way. You outreach for weeks with no results, then suddenly deals close in clusters. You learn slowly, then suddenly everything clicks. The operator trusts the process through the invisible phase before the threshold.',
    whyItMatters: 'Without threshold awareness, you quit right before the breakthrough. You interpret the flat zone as failure instead of recognizing it as the pre-threshold accumulation phase.',
    shadowExpression: 'Quitting in the accumulation phase. Expecting linear results from nonlinear systems. Restarting when patience was the answer.',
    healthyExpression: 'Trusting the invisible accumulation phase. Continuing inputs even without visible results. Recognizing threshold signals.',
    warningSigns: ['Abandoning systems that have not had enough time to compound', 'Expecting proportional results from every input', 'Frustration with plateau phases'],
    diagnosticQuestions: ['Am I in the accumulation phase or the payoff phase?', 'Am I quitting before the threshold?', 'What signals indicate I am close to a phase change?'],
    examples: {
      physical: ['Fitness plateaus precede sudden performance jumps', 'Weight loss often happens in drops after flat periods'],
      mental: ['Learning plateaus precede sudden comprehension breakthroughs', 'Creative blocks often precede major innovations'],
      social: ['Relationships deepen after passing through conflict thresholds', 'Trust has a tipping point after consistent reliability'],
      business: ['Revenue often surges after months of consistent outreach', 'Brand recognition hits a tipping point and self-reinforces'],
      spiritual: ['Spiritual breakthroughs follow sustained practice through doubt', 'Purpose clarity arrives suddenly after long reflection']
    },
    dailyApplications: ['Identify one system in the accumulation phase and protect it', 'Do not measure threshold systems daily', 'Ask: have I given this enough time to reach the tipping point?'],
    nightlyReflections: ['What am I building that has not hit its threshold yet?', 'Did I protect or abandon a pre-threshold system today?'],
    quotes: ['The breakthrough is always preceded by the invisible grind.', 'You cannot see the tipping point from below it.', 'Patience is not passive. It is strategic accumulation.'],
    relatedLaws: ['compounding', 'delay', 'rhythm']
  },
  {
    id: 'delay',
    title: 'Delay',
    category: 'Reality',
    essence: 'Consequences arrive later than actions. The gap between input and outcome is where discipline lives.',
    explanation: 'You eat poorly today and feel fine tomorrow — the consequence arrives months later. You outreach today and see no response — the client closes weeks later. Delay is the space between cause and effect. Most people fail because they cannot sustain effort through the delay. The operator trusts the delay and keeps executing.',
    whyItMatters: 'Without delay awareness, you judge actions by immediate results and abandon effective systems before they produce outcomes.',
    shadowExpression: 'Judging today by today\'s results. Quitting effective systems because the payoff is delayed. Living for immediate gratification.',
    healthyExpression: 'Executing today for future outcomes. Trusting the delay while maintaining discipline. Measuring leading indicators, not just lagging ones.',
    warningSigns: ['Judging effort by same-day results', 'Abandoning working systems for faster alternatives', 'Impatience with proven processes'],
    diagnosticQuestions: ['What am I doing today that will matter in 3 months?', 'What delayed consequence is arriving now from past decisions?', 'Am I measuring the right timeframe?'],
    examples: {
      physical: ['Exercise benefits appear weeks or months after starting', 'Poor nutrition consequences are delayed by weeks or years'],
      mental: ['Learning investments pay off months after the study period', 'Skill decay is not noticed until the skill is needed'],
      social: ['Relationship neglect shows up months later in trust erosion', 'Networking investments pay off when opportunities arise later'],
      business: ['Outreach today becomes revenue next quarter', 'Poor client management today becomes reputation damage later'],
      spiritual: ['Daily practice depth shows in crisis moments months later', 'Character formation happens slowly then reveals suddenly']
    },
    dailyApplications: ['Do one thing today with no expectation of immediate return', 'Identify a delayed consequence arriving from a past decision', 'Trust the process through the delay'],
    nightlyReflections: ['What did I invest in today that will pay off later?', 'What delayed consequence am I experiencing from a past choice?'],
    quotes: ['Delayed consequences are still consequences.', 'Discipline lives in the gap between action and result.', 'The operator executes today for a future they trust but cannot yet see.'],
    relatedLaws: ['compounding', 'thresholds', 'feedback']
  },
  {
    id: 'resonance',
    title: 'Resonance',
    category: 'Leverage',
    essence: 'Aligned energy amplifies. Misaligned energy cancels. Alignment turns effort into force.',
    explanation: 'When your actions, identity, environment, and goals are aligned, effort produces disproportionate results. When they are misaligned, effort feels heavy and results feel scarce. Resonance is the multiplier effect of alignment. The operator designs for resonance by ensuring all systems point in the same direction.',
    whyItMatters: 'Without resonance, you work hard with diminishing returns. With resonance, moderate effort produces exceptional results because every system reinforces every other system.',
    shadowExpression: 'Grinding harder without checking alignment. Forcing results through misaligned systems.',
    healthyExpression: 'Checking alignment before increasing effort. Designing systems that reinforce each other. Reducing friction through coherence.',
    warningSigns: ['Hard work producing weak results', 'Feeling drained despite doing meaningful work', 'Systems working against each other'],
    diagnosticQuestions: ['Are my systems pointing in the same direction?', 'Where is misalignment creating friction?', 'What would happen if everything resonated?'],
    examples: {
      physical: ['Aligned training, nutrition, and sleep amplify fitness results', 'Misaligned habits cancel each other out'],
      mental: ['Aligned beliefs and actions create confidence', 'Misaligned values and behavior create anxiety'],
      social: ['Aligned team vision multiplies output', 'Misaligned expectations destroy partnerships'],
      business: ['Brand, offer, and delivery alignment creates premium perception', 'Misaligned pricing and quality erode trust'],
      spiritual: ['Aligned purpose, practice, and behavior create peace', 'Misalignment between values and actions creates inner conflict']
    },
    dailyApplications: ['Check alignment between your identity and your actions today', 'Reduce one source of internal friction', 'Design one system to reinforce another'],
    nightlyReflections: ['Where did I feel aligned and effortless today?', 'Where did I feel friction from misalignment?'],
    quotes: ['Alignment turns effort into force.', 'When everything resonates, moderate input creates extraordinary output.', 'Friction is a signal of misalignment, not a signal to push harder.'],
    relatedLaws: ['identity', 'environment', 'emergence']
  },
  {
    id: 'constraint',
    title: 'Constraint Creates Form',
    category: 'Structure',
    essence: 'Limits are not obstacles. They are the architecture that gives energy shape and direction.',
    explanation: 'A river without banks is a flood. Energy without structure is chaos. The operator does not resent constraints — they design them. Deadlines, budgets, rules of engagement, and minimum standards are not restrictions. They are the architecture that turns raw energy into focused output.',
    whyItMatters: 'Without constraints, you drift into formlessness. Infinite options produce paralysis. Deliberate constraints create clarity, speed, and quality.',
    shadowExpression: 'Eliminating all constraints and wondering why nothing gets done. Or imposing constraints so rigid they stifle creativity.',
    healthyExpression: 'Designing constraints that channel energy productively. Using limits as creative catalysts.',
    warningSigns: ['Too many options leading to no action', 'Removing structure and expecting more freedom', 'Chaos where systems should exist'],
    diagnosticQuestions: ['What constraint am I missing here?', 'What would happen if I imposed a deliberate limit?', 'Where is formlessness posing as freedom?'],
    examples: {
      physical: ['Training programs constrain exercise selection to produce results', 'Meal planning constrains choices to improve nutrition'],
      mental: ['Deadlines constrain time and produce focus', 'Writing prompts constrain topic and produce creativity'],
      social: ['Boundaries constrain behavior and produce healthy relationships', 'Roles constrain responsibility and produce accountability'],
      business: ['Pricing minimums constrain client type and protect margins', 'Scope limits constrain projects and produce on-time delivery'],
      spiritual: ['Ritual constrains practice and produces consistency', 'Vows constrain choice and produce depth']
    },
    dailyApplications: ['Add one deliberate constraint to a current project', 'Identify where too much freedom is producing paralysis', 'Design a rule that channels your energy better'],
    nightlyReflections: ['What constraint served me well today?', 'Where did I need more structure?'],
    quotes: ['Constraint creates form.', 'I do not tolerate chaos where systems can exist.', 'Freedom without structure produces nothing. Structure without freedom produces nothing alive.'],
    relatedLaws: ['emergence', 'tradeoff', 'entropy']
  },
  {
    id: 'identity',
    title: 'Identity Organizes Behavior',
    category: 'Identity',
    essence: 'Who you believe you are determines what you do. Identity is the script behind behavior.',
    explanation: 'Behavior follows identity. A person who identifies as disciplined does not need motivation to stick to a schedule. A person who identifies as a systems operator structures naturally. Identity is the deep script running beneath every decision. The operator consciously designs their identity rather than inheriting one from environment or history.',
    whyItMatters: 'Without conscious identity, you default to old scripts. You react instead of operate. Management of behavior is exhausting. Management of identity changes behavior automatically.',
    shadowExpression: 'Performing an identity without embodying it. Or letting old identity scripts run unchallenged.',
    healthyExpression: 'Consciously choosing identity statements. Aligning daily behavior with chosen identity. Reinforcing identity through action, not just words.',
    warningSigns: ['Actions contradicting stated values', 'Needing motivation for routine tasks', 'Reverting to old patterns under stress', 'Identity driven by environment rather than choice'],
    diagnosticQuestions: ['Who am I operating as right now?', 'Is this the identity I chose or the one I defaulted to?', 'What would the operator I want to be do in this situation?'],
    examples: {
      physical: ['Athlete identity drives consistent training without willpower', 'Health identity drives food choices automatically'],
      mental: ['Learner identity drives curiosity and study habits', 'Systems thinker identity drives structural approach to problems'],
      social: ['Leader identity drives responsibility and initiative', 'Builder identity drives long-term relationship investment'],
      business: ['Operator identity drives systematic business management', 'Professional identity drives quality standards and pricing discipline'],
      spiritual: ['Practitioner identity drives daily discipline', 'Seeker identity drives continuous growth and humility']
    },
    dailyApplications: ['Read your identity statement before starting work', 'Before a key decision, ask: what would the operator do?', 'Notice where old identity scripts are running'],
    nightlyReflections: ['Did I operate from my chosen identity today?', 'Where did an old script take over?'],
    quotes: ['Identity is the script behind behavior.', 'I am a systems operator who converts complexity into clarity and leverage.', 'This is how I operate now.', 'I do not drift. I direct.'],
    relatedLaws: ['environment', 'resonance', 'fractals']
  },
  {
    id: 'environment',
    title: 'Environment Shapes Outcome',
    category: 'Reality',
    essence: 'You are shaped by what surrounds you. Design the environment, and the behavior follows.',
    explanation: 'Willpower is unreliable. Environment is consistent. If junk food is on the counter, you eat it. If tools are on the desk, you use them. The operator does not rely on discipline alone — they design environments that make the right behavior easy and the wrong behavior hard.',
    whyItMatters: 'Without environment design, you fight willpower battles daily. With environment design, the system does the work for you.',
    shadowExpression: 'Blaming yourself for behavior that the environment is producing. Or ignoring environmental influence entirely.',
    healthyExpression: 'Designing physical, digital, and social environments that support your identity and goals.',
    warningSigns: ['Relying on willpower for everyday decisions', 'Environments that contradict goals', 'Underperformance tied to location or social context'],
    diagnosticQuestions: ['What environment am I operating in right now?', 'Is this environment designed for the outcome I want?', 'What one environmental change would produce the biggest behavior shift?'],
    examples: {
      physical: ['Gym setup at home removes the friction of going somewhere', 'Healthy food visible, junk food hidden'],
      mental: ['Clean workspace produces clearer thinking', 'Phone-free zones improve focus and depth'],
      social: ['Surrounding yourself with operators raises your standard', 'Removing toxic influences reduces drag'],
      business: ['CRM and dashboard tools keep priorities visible', 'Client selection shapes business quality more than strategy'],
      spiritual: ['Quiet space enables deeper practice', 'Consistent ritual environment reinforces habit']
    },
    dailyApplications: ['Change one thing in your environment to support your goal', 'Remove one source of environmental friction', 'Notice how your location affects your performance'],
    nightlyReflections: ['How did my environment help or hinder me today?', 'What environmental change would improve tomorrow?'],
    quotes: ['The environment is always teaching.', 'Design the space. The behavior follows.', 'You do not rise to the level of your goals. You fall to the level of your environment.'],
    relatedLaws: ['identity', 'constraint', 'adaptation']
  },
  {
    id: 'sacrifice',
    title: 'Sacrifice / Exchange',
    category: 'Execution',
    essence: 'Meaningful gain requires intentional release. What you are unwilling to sacrifice defines your ceiling.',
    explanation: 'Every level requires giving up something from the previous level. The operator who wants the next result must sacrifice a comfort, habit, or commitment that belongs to the current level. Sacrifice is not loss — it is the price of transformation.',
    whyItMatters: 'Without willingness to sacrifice, you plateau at every level of growth. You carry old weight into new seasons.',
    shadowExpression: 'Refusing to let go. Carrying old habits into new ambitions. Wanting the result without paying the price.',
    healthyExpression: 'Consciously choosing what to sacrifice. Releasing with clarity, not resentment. Paying the price of the next level deliberately.',
    warningSigns: ['Plateauing despite effort', 'Holding onto comfort that conflicts with goals', 'Wanting transformation without paying its cost'],
    diagnosticQuestions: ['What am I unwilling to sacrifice?', 'What must I let go of to reach the next level?', 'What comfort is holding me back?'],
    examples: {
      physical: ['Athletic progress requires sacrificing comfort foods or rest days', 'Healing requires sacrificing activity temporarily'],
      mental: ['Deep expertise requires sacrificing breadth', 'Growth requires sacrificing the comfort of certainty'],
      social: ['Leveling up sometimes requires outgrowing relationships', 'Deep connection requires sacrificing emotional walls'],
      business: ['Scaling requires sacrificing direct control', 'Premium positioning requires sacrificing low-value clients'],
      spiritual: ['Deeper practice requires sacrificing distraction', 'Transformation requires sacrificing the old self-image']
    },
    dailyApplications: ['Identify one thing you should release today', 'Ask: what is this comfort costing me in growth?', 'Make one deliberate sacrifice in service of your vision'],
    nightlyReflections: ['What did I sacrifice today in service of my growth?', 'What am I still holding on to that I need to release?'],
    quotes: ['What you refuse to sacrifice defines your ceiling.', 'Every level costs the comfort of the previous one.', 'Sacrifice is not loss. It is precision.'],
    relatedLaws: ['tradeoff', 'thresholds', 'identity']
  },
  {
    id: 'interdependence',
    title: 'Interdependence',
    category: 'Leverage',
    essence: 'Nothing operates in isolation. Every system is connected. Leverage exists at the intersections.',
    explanation: 'Your income system affects your energy. Your energy affects your business output. Your business output affects your knowledge capture. Everything is connected. The operator does not optimize one system in isolation — they understand how systems interact and design for the whole.',
    whyItMatters: 'Without interdependence awareness, you optimize one system at the expense of others. You win in one area and lose in three.',
    shadowExpression: 'Optimizing one system while neglecting its dependencies. Treating systems as independent when they are connected.',
    healthyExpression: 'Understanding system connections. Optimizing the whole, not just parts. Building systems that reinforce each other.',
    warningSigns: ['Improving one area while another declines', 'Systems working against each other', 'Surprising side effects of changes'],
    diagnosticQuestions: ['How does this system affect the others?', 'What ripple effects will this change create?', 'Am I optimizing the whole or just one part?'],
    examples: {
      physical: ['Sleep quality affects energy, focus, mood, and recovery simultaneously', 'Overtraining one muscle group creates imbalances elsewhere'],
      mental: ['Mental fatigue from one area reduces capacity in all others', 'Learning in one field enriches thinking in another'],
      social: ['Work stress spills into relationships', 'Strong relationships provide support that improves work performance'],
      business: ['Underpricing drains energy, which reduces quality, which reduces reputation', 'Great delivery creates referrals, which reduces outreach burden'],
      spiritual: ['Inner clarity improves decision-making in business', 'Business success without spiritual grounding creates emptiness']
    },
    dailyApplications: ['Notice how one system is affecting another today', 'Make one change that benefits multiple systems', 'Avoid optimizing one area at the expense of the whole'],
    nightlyReflections: ['How did my systems interact today?', 'Where did a positive or negative ripple travel between systems?'],
    quotes: ['Everything is connected. Everything.', 'Optimize the whole, not just the part.', 'Leverage exists at intersections, not in isolation.'],
    relatedLaws: ['resonance', 'emergence', 'feedback']
  }
];

// ── QUOTE BANKS ───────────────────────────────────────────────
const QUOTE_BANKS = {
  identity: [
    { id: 'q-id-1', text: 'I am a systems operator who converts complexity into clarity and leverage.', category: 'identity' },
    { id: 'q-id-2', text: 'I do not chase opportunities. I build systems that produce them.', category: 'identity' },
    { id: 'q-id-3', text: 'I do not drift. I direct.', category: 'identity' },
    { id: 'q-id-4', text: 'This is how I operate now.', category: 'identity' },
    { id: 'q-id-5', text: 'I am not reacting. I am recalibrating.', category: 'identity' },
    { id: 'q-id-6', text: 'My identity is my operating system. I choose it deliberately.', category: 'identity' }
  ],
  structure: [
    { id: 'q-st-1', text: 'I structure everything.', category: 'structure' },
    { id: 'q-st-2', text: 'If it is broken, I redesign it.', category: 'structure' },
    { id: 'q-st-3', text: 'Everything I touch becomes more organized, more efficient, and more valuable.', category: 'structure' },
    { id: 'q-st-4', text: 'I do not tolerate chaos where systems can exist.', category: 'structure' },
    { id: 'q-st-5', text: 'Order is not rigidity. It is the architecture of freedom.', category: 'structure' },
    { id: 'q-st-6', text: 'Structure is the bridge between intention and execution.', category: 'structure' }
  ],
  execution: [
    { id: 'q-ex-1', text: 'I do not need motivation. I operate on structure.', category: 'execution' },
    { id: 'q-ex-2', text: 'Clarity comes from action, not thought.', category: 'execution' },
    { id: 'q-ex-3', text: 'I act, then refine.', category: 'execution' },
    { id: 'q-ex-4', text: 'Small, consistent execution beats emotional bursts every time.', category: 'execution' },
    { id: 'q-ex-5', text: 'Execution is the only proof of intention.', category: 'execution' },
    { id: 'q-ex-6', text: 'Done is better than perfect. Refined is better than done.', category: 'execution' }
  ],
  leverage: [
    { id: 'q-lv-1', text: 'I turn effort into systems, and systems into freedom.', category: 'leverage' },
    { id: 'q-lv-2', text: 'Every action should echo beyond itself.', category: 'leverage' },
    { id: 'q-lv-3', text: 'If it does not scale, I redesign it.', category: 'leverage' },
    { id: 'q-lv-4', text: 'I build once and use repeatedly.', category: 'leverage' },
    { id: 'q-lv-5', text: 'Leverage is the difference between working hard and building wealth.', category: 'leverage' },
    { id: 'q-lv-6', text: 'Systems compound. Effort does not.', category: 'leverage' }
  ],
  reality: [
    { id: 'q-re-1', text: 'I track reality, not emotion.', category: 'reality' },
    { id: 'q-re-2', text: 'No input means no output.', category: 'reality' },
    { id: 'q-re-3', text: 'Insight without execution is wasted potential.', category: 'reality' },
    { id: 'q-re-4', text: 'If I can track it, I can improve it.', category: 'reality' },
    { id: 'q-re-5', text: 'Reality does not care about my story. It responds to my system.', category: 'reality' },
    { id: 'q-re-6', text: 'The scoreboard does not lie.', category: 'reality' }
  ],
  patterns: [
    { id: 'q-pt-1', text: 'The visible event is usually the surface of an invisible pattern.', category: 'patterns' },
    { id: 'q-pt-2', text: 'What repeats becomes real.', category: 'patterns' },
    { id: 'q-pt-3', text: 'Every system is perfectly designed to produce what it keeps producing.', category: 'patterns' },
    { id: 'q-pt-4', text: 'What is not maintained will drift.', category: 'patterns' },
    { id: 'q-pt-5', text: 'Identity is the script behind behavior.', category: 'patterns' },
    { id: 'q-pt-6', text: 'Alignment turns effort into force.', category: 'patterns' },
    { id: 'q-pt-7', text: 'Small patterns become large consequences.', category: 'patterns' },
    { id: 'q-pt-8', text: 'The environment is always teaching.', category: 'patterns' },
    { id: 'q-pt-9', text: 'Delayed consequences are still consequences.', category: 'patterns' },
    { id: 'q-pt-10', text: 'Mastery is reading the law beneath the appearance.', category: 'patterns' }
  ]
};

// ── ALL QUOTES FLAT ───────────────────────────────────────────
const ALL_QUOTES = Object.values(QUOTE_BANKS).flat();
const MORNING_QUOTES = [...QUOTE_BANKS.identity, ...QUOTE_BANKS.structure, ...QUOTE_BANKS.execution];
const NIGHT_QUOTES = [...QUOTE_BANKS.leverage, ...QUOTE_BANKS.reality, ...QUOTE_BANKS.patterns];

// ── JOURNAL TEMPLATES ─────────────────────────────────────────
const JOURNAL_TEMPLATES = [
  { id: 'free', name: 'Free Reflection', prompts: ['Write freely about what is on your mind.'] },
  { id: 'situation', name: 'Situation Analysis', prompts: ['What happened?', 'What was my reaction?', 'What law was operating beneath the surface?', 'What would the operator do differently?'] },
  { id: 'lesson', name: 'Lesson From Today', prompts: ['What did I learn today?', 'How does this connect to my systems?', 'How will I apply this going forward?'] },
  { id: 'relationship', name: 'Relationship Pattern Audit', prompts: ['What pattern keeps showing up?', 'What law is driving this?', 'What is my role in maintaining this pattern?', 'What one change would shift the dynamic?'] },
  { id: 'business', name: 'Business Pattern Audit', prompts: ['What business pattern am I noticing?', 'Is this serving or limiting growth?', 'What system change would address the root?'] },
  { id: 'identity-audit', name: 'Identity Audit', prompts: ['Who did I operate as today?', 'Was that my chosen identity or my default?', 'Where did the old script run?', 'What must I reinforce?'] },
  { id: 'system-note', name: 'System Improvement Note', prompts: ['Which system needs attention?', 'What is broken or drifting?', 'What is the simplest fix?', 'When will I implement it?'] }
];

// ── PRICING OS SEED DATA ──────────────────────────────────────
const DEFAULT_PRICING_DOCTRINE = {
  minimumProjectPrice: 500,
  minimumQuickTaskPrice: 150,
  partnerRatePolicy: 'Partner rates are intentional, not default. Reserved for long-term strategic relationships only.',
  rushFeePolicy: '25% rush premium on all work with less than 48-hour turnaround.',
  depositPercentage: 50,
  revisionLimits: 2,
  retainerBoundaries: 'Retainers start at $1,500/month minimum. Include clearly defined scope and overage rates.',
  customWorkFloor: 'Custom work starts from structure, not emotion. Scope first, price second.',
  doctrineStatements: [
    'Never quote below minimum.',
    'Rush work incurs premium. No exceptions.',
    'Partner rates are intentional, not default.',
    'Custom work starts from structure, not emotion.',
    'Repeated work should be productized.',
    'If it drains more than it builds, the price is wrong.',
    'Pricing is a system. Treat it like one.'
  ]
};

const DEFAULT_OFFER_LIBRARY = [
  {
    id: 'offer-1',
    name: 'Business Formation Package',
    category: 'Setup Concierge',
    pricingModel: 'Fixed',
    basePrice: 1200,
    priceRange: '$800 – $2,000',
    scope: 'LLC formation, EIN, compliance setup, operating agreement template, 30-day support.',
    idealClient: 'First-time business owners who need structure, not just paperwork.',
    turnaround: '5–7 business days',
    revisions: 1,
    addOns: ['Registered agent service', 'Bank account setup guide', 'Business plan template'],
    upsellPath: 'Monthly compliance retainer',
    notes: 'Core revenue driver. Standardize scope to reduce delivery time.'
  },
  {
    id: 'offer-2',
    name: 'Website Build / Revamp',
    category: 'Website / Revamp',
    pricingModel: 'Fixed',
    basePrice: 2500,
    priceRange: '$1,500 – $5,000',
    scope: '5–8 page responsive website. Design, copy placement, SEO foundations, mobile optimization.',
    idealClient: 'Small businesses needing professional web presence aligned with brand.',
    turnaround: '2–3 weeks',
    revisions: 2,
    addOns: ['Copywriting', 'Logo refinement', 'Ongoing maintenance retainer'],
    upsellPath: 'Monthly site maintenance + content updates',
    notes: 'High-leverage. Build templates to reduce per-project time.'
  },
  {
    id: 'offer-3',
    name: 'Event Photography',
    category: 'Photography',
    pricingModel: 'Event Rate',
    basePrice: 600,
    priceRange: '$400 – $1,200',
    scope: 'Up to 4 hours of coverage. 50+ edited photos delivered within 5 business days.',
    idealClient: 'Organizations hosting events, galas, community activations.',
    turnaround: '5 business days',
    revisions: 1,
    addOns: ['Extended coverage hours', 'Same-day preview gallery', 'Printed media package'],
    upsellPath: 'Recurring event partnership',
    notes: 'Bundle with social media content package for higher value.'
  },
  {
    id: 'offer-4',
    name: 'Quick-Turn Design',
    category: 'Design / Creative',
    pricingModel: 'Fixed',
    basePrice: 300,
    priceRange: '$150 – $600',
    scope: 'Social media graphics, flyers, one-off brand assets. Up to 3 deliverables.',
    idealClient: 'Businesses needing fast creative assets without a full branding engagement.',
    turnaround: '2–3 business days',
    revisions: 1,
    addOns: ['Rush delivery', 'Additional formats', 'Source file delivery'],
    upsellPath: 'Monthly design retainer or full brand package',
    notes: 'Productize into tiered packages. Track time carefully — easy to over-deliver.'
  },
  {
    id: 'offer-5',
    name: 'Digital Product Template',
    category: 'Digital Products',
    pricingModel: 'Licensing',
    basePrice: 49,
    priceRange: '$29 – $149',
    scope: 'Downloadable template, guide, or toolkit. Built once, sold repeatedly.',
    idealClient: 'Entrepreneurs, small business owners, self-starters.',
    turnaround: 'Instant delivery',
    revisions: 0,
    addOns: ['Bundle pricing', 'Custom implementation session'],
    upsellPath: 'Consulting session or done-for-you implementation',
    notes: 'Pure leverage. Every sale is margin. Prioritize building the catalog.'
  }
];

const PRICING_CATEGORIES = ['Setup Concierge', 'Website / Revamp', 'Photography', 'Design / Creative', 'Digital Products', 'Consulting / Strategy'];
const PRICING_MODELS = ['Fixed', 'Retainer', 'Event Rate', 'Day Rate', 'Hourly', 'Subscription', 'Licensing', 'Custom Quote'];

// ── DEFAULT STATE ─────────────────────────────────────────────
const STATE_VERSION = '1.0.0';
const STORAGE_KEY = 'systemDashboard_v1';

function getDefaultState() {
  return {
    version: STATE_VERSION,
    meta: {
      lastModified: new Date().toISOString(),
      createdAt: new Date().toISOString()
    },
    profile: {
      identityStatement: 'I am a systems operator who converts complexity into clarity and leverage.',
      onboardingComplete: false,
      priorityDomains: [],
      weeklyObjective: 'Force daily business input while capturing knowledge from work.',
      focusLaws: []
    },
    systems: {
      income: { checklist: {}, notes: '', weeklyMetrics: { systemsLearned: 0, notesCaptured: 0 } },
      business: { checklist: {}, notes: '', weeklyMetrics: { leads: 0, calls: 0, clients: 0, revenue: 0 } },
      knowledge: { checklist: {}, notes: '', weeklyMetrics: { postsCreated: 0, frameworksCreated: 0, reusableAssets: 0 } },
      energy: { scores: {}, notes: '', weeklyMetrics: { avgSleep: 0, avgFocus: 0, avgEnergy: 0 } }
    },
    dailyLogs: {},
    morningEntries: [],
    nightEntries: [],
    weeklyReviews: [],
    journalEntries: [],
    patternMaps: [],
    patternDecodes: [],
    favoriteQuotes: [],
    quoteOfTheWeek: null,
    pricing: {
      doctrine: { ...DEFAULT_PRICING_DOCTRINE },
      offers: [...DEFAULT_OFFER_LIBRARY.map(o => ({ ...o }))],
      quotes: [],
      projectReviews: [],
      productizationNotes: [],
      weeklyPricingReviews: [],
      revenueGoal: 5000
    },
    settings: {
      theme: 'dark',
      fontSize: 'medium',
      animations: true,
      morningBanner: true,
      nightBanner: true,
      revenueGoal: 5000
    }
  };
}

// ── STATE MIGRATION ───────────────────────────────────────────
function migrateState(state) {
  if (!state.version) state.version = '1.0.0';
  if (!state.meta) state.meta = { lastModified: new Date().toISOString(), createdAt: new Date().toISOString() };
  if (!state.pricing) {
    state.pricing = getDefaultState().pricing;
  }
  if (!state.patternDecodes) state.patternDecodes = [];
  if (!state.quoteOfTheWeek) state.quoteOfTheWeek = null;
  state.version = STATE_VERSION;
  return state;
}

// ── UTILITY: Deterministic Quote Rotation ─────────────────────
function getDaysSinceEpoch() {
  return Math.floor(Date.now() / 86400000);
}

function getDailyQuote(pool) {
  if (!pool || pool.length === 0) return ALL_QUOTES[0];
  const idx = getDaysSinceEpoch() % pool.length;
  return pool[idx];
}

function getMorningQuote() { return getDailyQuote(MORNING_QUOTES); }
function getNightQuote() { return getDailyQuote(NIGHT_QUOTES); }
function getLawOfTheDay() { return LAWS_LIBRARY[getDaysSinceEpoch() % LAWS_LIBRARY.length]; }
