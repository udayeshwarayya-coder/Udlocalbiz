import { Calendar, GraduationCap, Target, Users } from 'lucide-react';

const TEAM_MEMBERS = [
  { name: 'Udayeshwarayya Hiremath', usn: '2BL25CI054' },
  { name: 'Muragesh Bangi', usn: '2BL25CI028' },
  { name: 'Sevant Kumar', usn: '2BL25CI042' },
  { name: 'Koteppa Kotre', usn: '2BL25CI022' },
];

const TIMELINE = [
  {
    phase: 'Month 1',
    title: 'Foundation',
    points: [
      'Problem definition with local Vijayapura shop scenarios',
      'UI architecture, navigation structure, and data modeling',
      'Homepage, authentication flows, and demo dataset setup',
    ],
  },
  {
    phase: 'Month 2',
    title: 'Core Features',
    points: [
      'Customer Marketplace with search, category filters, and cart',
      'Seller Hub for business profile, product CRUD, and order updates',
      'Demo checkout flow with simulated UPI QR confirmation',
    ],
  },
  {
    phase: 'Month 3',
    title: 'Final Development & AI',
    points: [
      'Market Analytics dashboard powered by Recharts',
      'Bilingual English/Hindi 5-step Learning Centre with quizzes',
      'Vyapar AI shop-finder chatbot integration and Admin moderation',
    ],
  },
];

export function AboutPage() {
  return (
    <div className="max-w-[1100px] mx-auto px-5 sm:px-6 py-12 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-medium text-blue-700">About This Project</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Local Business Promotion &amp; Market Analytics Portal
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          A second-year engineering college project created at{' '}
          <strong className="text-slate-900">
            BLDEA&apos;s V P Dr PG Halakatti College of Engineering &amp; Technology, Vijayapur
          </strong>{' '}
          under the guidance of <strong className="text-slate-900">Mrs. Poornima Mamadapur</strong>.
        </p>
      </div>

      {/* Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-slate-800 flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">Problem Statement</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Small neighbourhood shops often depend entirely on walk-in customers. Limited online
            visibility, lack of digital onboarding guidance, and no simple way to track sales or
            product demand prevent local owners from competing with large e-commerce platforms.
          </p>
        </div>

        <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-white border border-blue-200 text-blue-700 flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">Proposed Solution</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Localbizportal brings together a local digital marketplace, an AI shop-finder chatbot
            (Vyapar AI) that maps any product query directly to nearby shops, a seller inventory &amp;
            order hub, interactive Recharts market analytics, and a bilingual 5-step guide to go
            online.
          </p>
        </div>
      </div>

      {/* 3-Month Development Timeline */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-700" />
          <h2 className="font-display text-2xl font-bold text-slate-900">
            3-Month Development Timeline
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIMELINE.map((item) => (
            <div key={item.phase} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <p className="text-xs font-mono font-semibold text-blue-700">{item.phase}</p>
              <h3 className="font-display text-lg font-bold text-slate-900">{item.title}</h3>
              <ul className="space-y-2 text-sm text-slate-600 list-disc pl-4">
                {item.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Project Team */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-blue-400" />
            <h2 className="font-display text-xl font-bold">Project Team</h2>
          </div>
          <span className="text-xs text-slate-300">
            Mentor: <strong className="text-white">Mrs. Poornima Mamadapur</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.usn}
              className="p-4 rounded-xl bg-slate-800/70 border border-slate-700 space-y-1"
            >
              <p className="font-display text-sm font-semibold text-white">{member.name}</p>
              <p className="font-mono text-xs text-blue-300">{member.usn}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
