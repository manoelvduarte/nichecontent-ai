import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-5xl font-bold mb-4">NicheContent AI</h1>
      <p className="text-lg mb-8">Gere conteúdo autêntico para o seu nicho.</p>
      <Link href="/dashboard" className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
        Acessar Dashboard
      </Link>
    </div>
  );
}