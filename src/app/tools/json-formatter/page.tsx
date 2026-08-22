import ToolContent from '@/components/ToolContent';

export const metadata = {
  title: 'JSON Studio & TypeScript Generator - DevKit Tools',
  description: 'Format, validate, repair, and convert raw JSON data into clean TypeScript interfaces instantly.',
};

export default function JsonFormatterPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white">JSON Studio & TypeScript Generator</h1>
        <p className="text-slate-400 mt-2">Validate, format, and convert raw JSON payloads into strongly typed interfaces.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 min-h-[250px] flex items-center justify-center">
        [ JSON & TS Studio Interface ]
      </div>

      <ToolContent
        title="JSON Studio & TypeScript Generator"
        description="JSON Studio provides a complete suite for inspecting, formatting, repairing, and converting JSON payloads. Developers can parse complex API responses, generate strongly typed TypeScript interfaces, and catch syntax errors instantly."
        features={[
          'Instant JSON syntax validation and auto-repair for broken structures.',
          'Auto-generates clean, nested TypeScript type interfaces.',
          'Minify or pretty-print modes with custom indentation controls.',
          'Client-side execution keeps sensitive API keys and payloads private.'
        ]}
        useCases={[
          'Formatting raw API responses into structured visual trees.',
          'Converting backend JSON models into frontend TypeScript interfaces.',
          'Debugging invalid syntax errors in configuration files like package.json.'
        ]}
        faqs={[
          { q: 'Can this tool process large JSON files?', a: 'Yes. It leverages optimized client-side parsers capable of handling large payloads.' },
          { q: 'Is my data stored or sent to an external API?', a: 'No. All validation and generation run locally in your browser session.' }
        ]}
      />
    </div>
  );
}
