"use client"
import { useState } from "react"

export function ContactForm(){
    const [name, setName] = useState("")
    const[message, setMessage] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const text = `Bonjour Rayan ! Je m'appelle ${name}.\n\n${message}`
        const url = `https://wa.me/237676135497?text=${encodeURIComponent(text)}`
        window.open(url,"_blank")
    }

    return (
        <section className="py-24 px-6 bg-black">
            <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">Parlons de ton projet</h2>
            <p className="tex-gray-400 text-center mb-10">
                Reponds en moins de 24h sur Whatsapp
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                    type="text" 
                    value={name}
                    onChange={(e)=> setName(e.target.value)}
                    placeholder="Ton prenom / Nom de ta boutique"
                    className="w-full p-4 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors" 
                    required
                    />
                <textarea 
                    value={message}
                    onChange={(e)=> setMessage(e.target.value)}
                    placeholder="Decris ton projet en 2 lignes..."
                    className="w-full h-36 p-4 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors resize-none"
                    required
                />
                <button 
                type="submit"
                className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-4 rounded-lg transition-colors"
                >
                    💬 Envoyer sur Whatsapp
                </button>
            </form>
            <p className="text-gray-600 text-sm text-center mt-6">
                toukaprayan6@gmail.com · +237 6 76 13 54 97
            </p>
            </div>
        </section>
    )
}