"use client"

import { Button } from "@/components/Button"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Star } from "lucide-react"
import Image from "next/image"

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-orange-50 pt-20 pb-32 lg:pt-32 lg:pb-40">
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                            <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                            <span>Bestseller para Dog Lovers</span>
                        </div>

                        <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                            30 Recetas Caseras y <span className="text-orange-500">Saludables</span> para tu Perro
                        </h1>

                        <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                            Transforma la salud de tu mascota con comida real. Olvídate de las alergias y problemas digestivos con recetas fáciles, nutritivas y aprobadas por expertos.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-10">
                            <Button href="https://checkout.wompi.co/l/hss87p" size="xl" className="w-full sm:w-auto">
                                Obtener Recetario Ahora
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <div className="text-sm text-gray-500 flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                <span>Pago 100% Seguro</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-center lg:justify-start gap-8 pt-8 border-t border-orange-100">
                            <div>
                                <p className="text-3xl font-bold text-gray-900">30+</p>
                                <p className="text-sm text-gray-600">Recetas Variadas</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-gray-900">100%</p>
                                <p className="text-sm text-gray-600">Naturales</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-gray-900">PDF</p>
                                <p className="text-sm text-gray-600">Descarga Inmediata</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Image/Visual Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex-1 relative"
                    >
                        <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
                            {/* Decorative blob */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-200/30 rounded-full blur-3xl -z-10" />

                            {/* Placeholder for Book Cover - Using a colored div + text if no image, or I can try to generate one. 
                  For now, I'll use a nice CSS representation of a book cover */}
                            <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl shadow-2xl p-8 flex flex-col justify-between transform rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
                                <div className="text-white/90 font-medium tracking-widest text-sm text-center border-b border-white/20 pb-4">
                                    GUÍA DEFINITIVA
                                </div>
                                <div className="text-center">
                                    <h2 className="text-4xl font-black text-white mb-2 font-serif drop-shadow-md">
                                        FOODIE<br />DOGS
                                    </h2>
                                    <p className="text-white/90 text-sm">30 Recetas de Amor</p>
                                </div>
                                <div className="space-y-3">
                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-white text-xs">
                                        🥗 Menús Balanceados
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-white text-xs">
                                        🧁 Premios Saludables
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
