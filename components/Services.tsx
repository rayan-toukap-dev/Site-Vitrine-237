const services = [
    {
        icon: "⚡",
        title: "Landing Page",
        desc: "1 page qui convertit. Parfait pour tester une offre.",
        price: "30 000 XAF"
    },
    {
        icon:"🏢",
        title: "Site Vitrine 3-5 pages", 
        desc:"Presente ton business, tes services, ton contact",
        price:"40 000 XAF"
    },
    {
        icon: "🔄",
        title: "Refonte Site", 
        desc: "Ton site actuel fait fuir ? On le refait propre et moderne.",
        price: "50 000 XAF"
    }
]

export function Services(){
    return(
        <section id="services" className="py-24 px-6 bg-gray-950">
            <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">Ce que je fais</h2>
            <p className="text-gray-400 text-center mb-16">Tout compris — hebergement, domaine, et deploiement sur Vercel.</p>
            <div className="grid md:grid-cols-3 gap-8">
                {services.map((s)=>(
                    <div 
                        key={s.title} 
                        className="border border-gray-800 bg-gray-900 p-8 rounded-xl hover:border-green-500 transition-colors"
                        >
                            <span className="text-4xl mb-4 block">{s.icon}</span>
                            <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                            <p className="text-gray-400 mb-6">{s.desc}</p>
                            <p className="text-gray-400 font-semibold">{s.price}</p>
                    </div>
                ))}
                </div>
            </div>
        </section>
    )
}