import Link from "next/link";

export default function Home() {
  return (
    <main>
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <span className="text-2xl font-bold text-orange-600">TradesLink</span>
          <Link href="/job" className="bg-orange-600 text-white px-4 py-2 rounded-lg">
            Postează o lucrare
          </Link>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Meseriași disponibili, aproape de tine</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Cererea de electricieni, instalatori și reparații este mare. Oferta de oameni buni este mică. 
          Te conectăm rapid cu meseriași verificați din zona ta.
        </p>
        <Link href="/job" className="inline-block bg-orange-600 text-white text-lg px-8 py-4 rounded-xl">
          Descrie lucrarea →
        </Link>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="font-semibold text-lg mb-2">Electricieni</h3>
            <p className="text-gray-600">Instalații noi, reparații, tablouri.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Instalatori</h3>
            <p className="text-gray-600">Sanitare, încălzire, țevi.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Handyman</h3>
            <p className="text-gray-600">Reparații mici, montaje, zugrăveli.</p>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-gray-500">
        TradesLink RO • Rezolvăm lipsa de meseriași, pas cu pas.
      </footer>
    </main>
  );
}
