export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4 text-slate-200 space-y-6">
      <h1 className="text-3xl font-bold text-white">About DevKit Tools</h1>

      <section className="space-y-4 text-sm text-slate-300 leading-relaxed">
        <p>
          DevKit Tools is a privacy-first collection of free online developer utilities designed to make daily programming tasks faster and safer.
        </p>

        <h2 className="text-xl font-semibold text-white">Why Use DevKit Tools?</h2>
        <ul className="list-disc list-inside space-y-2 text-slate-400">
          <li><strong>Zero Data Tracking:</strong> All computations run completely inside your web browser. No code, tokens, or text leave your local device.</li>
          <li><strong>Lightning Fast:</strong> Built on modern web technologies like Next.js for instant loading and responsive execution.</li>
          <li><strong>All-in-One Suite:</strong> From formatting raw JSON data to calculating text differences and inspecting security tokens, everything is accessible in one place.</li>
        </ul>
      </section>
    </div>
  );
}
