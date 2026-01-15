"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
    {
        name: "María G.",
        role: "Dueña de Max (Golden Retriever)",
        content: "Max tenía alergias terribles en la piel. Después de 2 semanas con estas recetas, su pelaje brilla y ya no se rasca. ¡Increíble!",
        rating: 5
    },
    {
        name: "Carlos R.",
        role: "Dueño de Luna (Bulldog Francés)",
        content: "Pensé que sería difícil cocinar, pero las recetas son súper sencillas. A Luna le encantan y yo me siento tranquilo sabiendo qué come.",
        rating: 5
    },
    {
        name: "Ana P.",
        role: "Dueña de Rocky (Mestizo)",
        content: "El mejor dinero invertido. Mi perro tiene 12 años y parece que rejuveneció. Tiene más energía y mejor ánimo.",
        rating: 5
    }
]

export function Testimonials() {
    return (
        <section className="py-24 bg-orange-900 text-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16">
                    Más de 500 dueños felices
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-lg mb-6 text-orange-50 italic">"{testimonial.content}"</p>
                            <div>
                                <p className="font-bold">{testimonial.name}</p>
                                <p className="text-sm text-orange-200">{testimonial.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
