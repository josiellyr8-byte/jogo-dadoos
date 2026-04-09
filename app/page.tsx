import JogoDados from '@/components/JogoDados';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-200 p-4">
      <h1 className="text-4xl font-black mb-8 text-gray-800">CAMPEONATO DE DADOS</h1>
      <JogoDados />
    </main>
  );
}