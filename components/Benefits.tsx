"use client"

import { motion } from "framer-motion"
import { Heart, ShieldCheck, ChefHat, Wallet } from "lucide-react"

const benefits = [
    {
        icon: Heart,
        title: "Mejora su Salud",
        description: "Ingredientes naturales que fortalecen su sistema inmune y mejoran su digestión desde la primera semana."
    },
    {
        icon: ShieldCheck,
        title: "Adiós Alergias",
        description: "Control absoluto sobre lo que come tu perro. Elimina conservantes y aditivos causantes de alergias."
    },
    {
        icon: ChefHat,
        title: "Fácil de Preparar",
        description: "Recetas diseñadas para dueños ocupados. Preparaciones sencillas con ingredientes que encuentras en cualquier mercado."
    },
    {
        icon: Wallet,
        title: "Ahorra Dinero",
        description: "Cocinar en casa puede ser más económico que comprar comida premium procesada, y mucho más saludable."
    }
]

export function Benefits() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        ¿Por qué elegir comida casera?
                    </h2>
                    <p className="text-gray-600 text-lg">
                        No es solo comida, es amor en cada bocado. Descubre los beneficios de alimentar a tu mejor amigo con recetas reales.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-orange-50/50 p-8 rounded-2xl hover:bg-orange-50 transition-colors border border-orange-100/50 hover:border-orange-200"
                        >
                            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6 text-orange-600">
                                <benefit.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
