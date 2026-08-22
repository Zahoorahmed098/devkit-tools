interface FAQItem {
  q: string;
  a: string;
}

interface ToolContentProps {
  title: string;
  description: string;
  features: string[];
  useCases: string[];
  faqs: FAQItem[];
}

export default function ToolContent({ title, description, features, useCases, faqs }: ToolContentProps) {
  return (
    <div className="max-w-4xl mx-auto mt-12 pt-8 border-t border-slate-800 text-slate-300 space-y-8 text-sm">
      <section>
        <h2 className="text-xl font-bold text-white mb-3">About {title}</h2>
        <p className="leading-relaxed text-slate-400">{description}</p>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800">
          <h3 className="text-base font-semibold text-white mb-3">Key Features</h3>
          <ul className="list-disc list-inside space-y-1.5 text-slate-400">
            {features.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800">
          <h3 className="text-base font-semibold text-white mb-3">Common Use Cases</h3>
          <ul className="list-disc list-inside space-y-1.5 text-slate-400">
            {useCases.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div key={idx} className="bg-slate-900/30 p-4 rounded-lg border border-slate-800/80">
              <h3 className="font-semibold text-blue-400 mb-1">{item.q}</h3>
              <p className="text-slate-400">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
