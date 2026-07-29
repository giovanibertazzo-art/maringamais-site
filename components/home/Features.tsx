import { Shield, Bus, HeartPulse, Calendar } from "lucide-react";

export default function Features() {

  
      const features = [
  {
    icon: Shield,
    title: "Segurança",
    description: "Informações e serviços de segurança pública"
  },
  {
    icon: Bus,
    title: "Transporte",
    description: "Linhas, horários e informações dos ônibus"
  },
  {
    icon: HeartPulse,
    title: "Saúde",
    description: "Encontre unidades de saúde próximas"
  },
  {
    icon: Calendar,
    title: "Eventos",
    description: "Veja eventos acontecendo na cidade"
  }
];


  return (
    <section className="py-24 bg-[#F8FAFC]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-4xl font-bold text-slate-900">
            Tudo que Maringá precisa,
            <br />
            em um único aplicativo
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Uma plataforma criada para conectar cidadãos,
            serviços públicos e informações da cidade.
          </p>

        </div>


        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">


          {features.map((feature) => (

            <div
              key={feature.title}
              className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-md transition"
            >

            <div className="text-blue-600">
             <feature.icon size={40} />
            </div>


              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {feature.title}
              </h3>


              <p className="mt-3 text-slate-600">
                {feature.description}
              </p>


            </div>

          ))}


        </div>

      </div>

    </section>
  );
}