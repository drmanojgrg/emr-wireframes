import SocialPreviewGenerator from '@/components/social/SocialPreviewGenerator';

export default function SocialPreviewPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-gray-900 mb-4 text-center">
          Social Media Preview Generator
        </h1>
        <p className="text-gray-600 mb-6 text-center max-w-2xl">
          This is your social media preview image (1200x630px). 
          Take a screenshot or use tools like Puppeteer to generate the actual image file.
        </p>
        <div className="border border-gray-300 rounded-lg overflow-hidden" style={{ transform: 'scale(0.6)', transformOrigin: 'top left', marginBottom: '-190px', marginRight: '-480px' }}>
          <SocialPreviewGenerator />
        </div>
      </div>
    </div>
  );
}