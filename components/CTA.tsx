"use client"

import { Button } from "@/components/Button"
import { motion } from "framer-motion"
import { ArrowRight, Lock } from "lucide-react"

export function CTA() {
    return (
        <section className="py-20 lg:py-32 bg-orange-50">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100"
                >
                    <div className="grid md:grid-cols-2">
                        <div className="p-8 lg:p-12 flex flex-col justify-center bg-orange-500 text-white">
                            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                                Oferta Limitada
                            </h2>
                            <p className="text-orange-50 mb-8 text-lg">
                                Empieza hoy mismo a transformar la vida de tu mascota. Descarga inmediata del recetario completo.
                            </p>
                            <div className="flex flex-col gap-4">
                                <Button
                                    href="https://checkout.wompi.co/l/hss87p"
                                    variant="secondary"
                                    size="xl"
                                    className="w-full justify-between group"
                                >
                                    <span className="font-bold">Comprar Ahora</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                                <div className="flex items-center justify-center gap-2 text-sm text-orange-100/90">
                                    <Lock className="w-4 h-4" />
                                    <span>Pago seguro vía Wompi</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-8 lg:p-12 flex flex-col justify-center bg-white">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Lo que recibirás:</h3>
                            <ul className="space-y-4">
                                {[
                                    "30 Recetas balanceadas",
                                    "Guía de suplementación natural",
                                    "Lista de alimentos prohibidos",
                                    "Calculadora de porciones",
                                    "Acceso de por vida"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-600">
                                        <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
