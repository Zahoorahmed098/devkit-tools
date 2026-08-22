import ToolContent from '@/components/ToolContent';
import OcrTool from '@/components/tools/OcrTool'; // Imports your actual OCR interface component

export const metadata = {
  title: 'Free Image to Text & OCR Converter - DevKit Tools',
  description: 'Extract clean, editable text from images, scanned documents, and photos completely client-side in your browser.',
};

export default function OcrPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white">Image to Text & OCR Converter</h1>
        <p className="text-slate-400 mt-2">Extract clean text from images instantly using browser recognition engines.</p>
      </div>

      {/* Actual Working Interactive OCR Tool */}
      <OcrTool />

      {/* AdSense Rich Indexable Content */}
      <ToolContent
        title="Image to Text & OCR Converter"
        description="DevKit OCR Converter uses advanced optical character recognition engines to extract readable text from scanned files, screenshots, receipts, and photos. Processing runs entirely in your client environment, guaranteeing privacy and zero external network transmissions."
        features={[
          '100% Client-Side Privacy: Images never leave your device memory.',
          'Supports standard JPG, PNG, WEBP, and BMP image formats.',
          'Instant clipboard copy and text file export capabilities.',
          'Precise text parsing optimized for printed notes and code snippets.'
        ]}
        useCases={[
          'Digitizing text from printed book pages, invoices, and physical documents.',
          'Extracting code blocks from video tutorials and uncopyable screenshots.',
          'Converting receipt data into structured plain text for tracking.'
        ]}
        faqs={[
          { q: 'Is my uploaded file transmitted to any server?', a: 'No. OCR processing runs strictly in your browser using local web workers.' },
          { q: 'Is this tool completely free?', a: 'Yes, DevKit Tools offers free, unlimited access to all utilities without accounts.' }
        ]}
      />
    </div>
  );
}
