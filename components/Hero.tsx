export function Hero(){
    return (
        <section className="flex flex-col items-center justify-center text-center py-32 px-6 bg-black">
            <span className="text-green-400 text-sm font-semibold uppercase tracking-widest mb-4">
                Developpeur Web · Yaounde 
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Votre site vitrine pro <br/>
                <span className="text-green-400">livre en 48h</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mb-8">
                Je cree des sites modernes pour PME a Yaounde.
                 Design clean , rapide, Whatsapp integre. A partir de 30 000 XAF.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <a 
                href="https://wa.me/237676135497"
                className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-lg transition-colors"
                >
                💬 Me contacter sur Whatsapp
                </a>
                <a 
                    href="#services"
                    className="border border-gray-600 hover:border-gray-400 text-white px-8 py-4 rounded-lg transition-colors">
                        Voir mes services
                    </a>
            </div>
        </section>
    )
}