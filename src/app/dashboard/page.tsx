import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  // Ensure required env vars exist, otherwise show helpful message
  const missingEnv = !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (missingEnv) {
    return (
      <div className="p-8 text-white">
        <h1 className="text-2xl text-red-400">Configuração ausente: variáveis do Supabase</h1>
        <p className="mt-4">Defina <code>NEXT_PUBLIC_SUPABASE_URL</code> e <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> em <code>.env.local</code> ou nas variáveis de ambiente do seu deploy.</p>
        <p className="mt-2">Exemplo:</p>
        <pre className="bg-gray-900 p-3 rounded mt-2">NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key</pre>
      </div>
    );
  }

  // pass the cookies function reference (auth helper expects the function)
  const supabase = createServerComponentClient({ cookies });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect('/login'); // Se não houver sessão, redireciona para o login
  }

  return (
    <div className="p-8 text-white">
      <h1 className="text-2xl">Bem-vindo à sua Dashboard!</h1>
      <p>Seu email: {session.user.email}</p>
      <p className="mt-4">Aqui ficará o gerador de conteúdo.</p>

      {/* Formulário de Logout */}
      <form action="/auth/logout" method="post">
        <button type="submit" className="mt-6 px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700">
          Sair
        </button>
      </form>
    </div>
  );
}