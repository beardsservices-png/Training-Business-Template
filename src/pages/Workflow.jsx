import { Link } from 'react-router-dom';

// The end-to-end pipeline every BHS job follows, grouped into four stages.
// This is the map the whole app teaches.

const stages = [
  {
    id: 'intake',
    label: 'Intake',
    color: '#0891B2',
    steps: [
      { icon: '📞', title: 'Call or Text Comes In', detail: 'A customer reaches out — from Google, Facebook, the website, or word of mouth.', tag: 'Customer' },
      { icon: '📝', title: 'Summary Form', detail: 'Bill (or you) captures a quick summary: name, number, and what they need. Brian gets notified.', tag: 'Bill / You' },
      { icon: '↩️', title: 'Call Back', detail: 'You follow up the same day to confirm details and build rapport.', tag: 'You' },
      { icon: '📍', title: 'Schedule Visit / Request Info', detail: 'Book a site visit, or ask for photos, dimensions, and measurements Brian needs.', tag: 'You + Customer' },
    ],
  },
  {
    id: 'estimate',
    label: 'Estimate',
    color: '#7C3AED',
    steps: [
      { icon: '🗂️', title: 'Create Lead in the BHS App', detail: 'Log the lead in the BHS App so nothing gets lost.', tag: 'BHS App' },
      { icon: '🤖', title: 'Build Estimate with AI', detail: "The BHS App drafts the line items for you using its built-in AI (Claude API / Claude Skills).", tag: 'BHS App + AI' },
      { icon: '✅', title: 'Review, Approve & Send', detail: 'Adjust anything, get Brian\'s OK, then email or text it to the customer.', tag: 'You + Brian' },
    ],
  },
  {
    id: 'job',
    label: 'The Job',
    color: '#0D9488',
    branch: 'If the customer accepts →',
    steps: [
      { icon: '🧾', title: 'Convert to Invoice', detail: 'One tap turns the approved estimate into an invoice in the BHS App.', tag: 'BHS App' },
      { icon: '📊', title: 'Track Time, Income & Expenses', detail: 'Log hours, materials, and costs against the job every day it runs.', tag: 'Daily habit' },
    ],
  },
  {
    id: 'close',
    label: 'Close Out',
    color: '#B45309',
    steps: [
      { icon: '💵', title: 'Final Payment', detail: 'Collect the final payment and log it against the job.', tag: 'You + Brian' },
      { icon: '🌟', title: 'Request 5-Star Google Review', detail: 'While the customer is happy, send the review link. Reviews are the #1 driver of new local jobs.', tag: 'You' },
    ],
  },
];

// Running start-index for each stage, so numbering flows 1..N across stages.
const stageOffsets = stages.reduce(
  (acc, stage) => {
    acc.offsets.push(acc.running);
    acc.running += stage.steps.length;
    return acc;
  },
  { offsets: [], running: 0 }
).offsets;

function StepCard({ step, color, n }) {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full flex items-start gap-3 bg-white border rounded-xl px-3 py-3 shadow-sm" style={{ borderColor: color + '40' }}>
        <span
          className="w-7 h-7 rounded-full text-white text-xs font-display font-bold flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: color }}
        >
          {n}
        </span>
        <span className="text-xl flex-shrink-0 leading-none mt-0.5">{step.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="font-display font-bold text-slate-800 text-sm leading-tight">{step.title}</div>
          <div className="text-xs text-slate-500 font-body leading-snug mt-0.5">{step.detail}</div>
          <span
            className="inline-block mt-1.5 text-[10px] font-body font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded"
            style={{ backgroundColor: color + '18', color }}
          >
            {step.tag}
          </span>
        </div>
      </div>
    </div>
  );
}

function Arrow({ color }) {
  return (
    <div className="flex flex-col items-center py-1">
      <div className="w-px h-3" style={{ backgroundColor: color + '80' }} />
      <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
        <path d="M1 1L6 6L11 1" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      </svg>
    </div>
  );
}

export default function Workflow() {
  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="font-display font-bold text-xl text-slate-800">The Workflow</h1>
        <p className="text-sm text-slate-500 font-body mt-1">
          How every BHS job moves from a first call to a five-star review. This is the map — the
          Simulation lets you walk it with real mock jobs.
        </p>
      </div>

      <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 flex gap-3">
        <span className="text-teal-500 text-lg flex-shrink-0">🧭</span>
        <p className="text-teal-800 font-body text-sm leading-relaxed">
          You don't have to memorize this. Just know the shape of it: leads come in, you turn them
          into estimates, estimates become jobs, jobs get tracked and paid, and happy customers leave
          reviews. Everything in this app supports one of these steps.
        </p>
      </div>

      {stages.map((stage, si) => (
        <div key={stage.id}>
          <div className="flex items-center gap-2 mb-3">
            <span
              className="text-xs font-display font-bold px-2.5 py-1 rounded-full text-white"
              style={{ backgroundColor: stage.color }}
            >
              {stage.label}
            </span>
            <div className="h-px flex-1" style={{ backgroundColor: stage.color + '30' }} />
          </div>

          {stage.branch && (
            <div className="text-xs font-body font-semibold text-slate-400 italic mb-2 ml-1">{stage.branch}</div>
          )}

          <div className="flex flex-col items-center">
            {stage.steps.map((step, i) => (
              <div key={i} className="w-full flex flex-col items-center">
                <StepCard step={step} color={stage.color} n={stageOffsets[si] + i + 1} />
                {i < stage.steps.length - 1 && <Arrow color={stage.color} />}
              </div>
            ))}
          </div>

          {si < stages.length - 1 && (
            <div className="flex justify-center py-2">
              <Arrow color="#94a3b8" />
            </div>
          )}
        </div>
      ))}

      <div className="rounded-2xl p-5 text-white text-center" style={{ backgroundColor: '#0D9488' }}>
        <div className="text-3xl mb-2">🔁</div>
        <div className="font-display font-bold text-base mb-1">And then it starts again.</div>
        <p className="text-white/80 font-body text-sm">
          A five-star review brings in the next call. That's the whole engine.
        </p>
      </div>

      <Link
        to="/simulation"
        className="block bg-white border-2 border-teal-200 rounded-2xl p-4 text-center hover:border-teal-400 hover:shadow-md transition-all"
      >
        <div className="font-display font-bold text-slate-800 text-sm">▶ Try the Simulation</div>
        <div className="text-xs text-slate-400 font-body mt-0.5">Walk this workflow step-by-step with a mock customer.</div>
      </Link>
    </div>
  );
}
