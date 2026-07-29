export default function Stats() {
  const stats = [
    {
      number: "400 mil+",
      title: "habitantes",
      description: "Uma plataforma pensada para toda Maringá",
    },
    {
      number: "10+",
      title: "áreas integradas",
      description: "Saúde, segurança, transporte e serviços",
    },
    {
      number: "24h",
      title: "informação disponível",
      description: "Dados e serviços sempre acessíveis",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-8">

          {stats.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 p-8 text-center shadow-sm"
            >

              <h3 className="text-4xl font-bold text-blue-600">
                {item.number}
              </h3>

              <p className="mt-2 text-xl font-semibold text-slate-900">
                {item.title}
              </p>

              <p className="mt-3 text-slate-500">
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}