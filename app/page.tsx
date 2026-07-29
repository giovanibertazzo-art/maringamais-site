import Navbar from "@/components/layout/Navbar";
import Stats from "@/components/home/Stats";
import Features from "@/components/home/Features";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC]">

      <Navbar />

      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              🚀 A cidade inteligente na palma da sua mão
            </span>

            <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-900">
              Tudo sobre Maringá,
              <br />
              em um único aplicativo.
            </h1>

            <p className="mt-6 text-lg text-slate-600 max-w-xl">
              O Maringá+ conecta cidadãos, serviços públicos,
              mobilidade, segurança, saúde, eventos e informações
              da cidade em uma experiência simples e inteligente.
            </p>

            <div className="mt-8 flex gap-4">

              <button className="rounded-xl bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700">
                Baixar aplicativo
              </button>

              <button className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-white">
                Conhecer funcionalidades
              </button>

            </div>
          </div>


          <div className="relative flex justify-center">

            <div className="w-[300px] h-[600px] rounded-[40px] bg-slate-900 shadow-2xl p-3">

              <div className="h-full rounded-[32px] bg-white overflow-hidden flex items-center justify-center">

                <div className="text-center px-6">

                  <div className="text-4xl">
                    🌳
                  </div>

                  <h2 className="mt-4 text-xl font-bold text-slate-900">
                    Maringá+
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    Sua cidade inteligente
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      <Stats />

      <Features />


    </main>
  );
}