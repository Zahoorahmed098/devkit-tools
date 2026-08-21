export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4 text-slate-200 space-y-6">
      <h1 className="text-3xl font-bold text-white">Terms of Service</h1>
      <p className="text-xs text-slate-400">Last updated: August 2026</p>

      <section className="space-y-3 text-sm text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">1. Acceptance of Terms</h2>
        <p>
          By accessing and using DevKit Tools, you accept and agree to be bound by the terms and provision of this agreement.
        </p>

        <h2 className="text-xl font-semibold text-white">2. Use License</h2>
        <p>
          DevKit Tools provides free web development utilities for personal and commercial use. The utilities are provided "as is" without warranty of any kind.
        </p>
      </section>
    </div>
  );
}
