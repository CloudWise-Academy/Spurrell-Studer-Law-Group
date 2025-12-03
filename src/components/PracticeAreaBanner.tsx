import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';

interface PracticeAreaBannerProps {
    title: string;
    subtitle: string;
    backgroundImage: string;
    icon: LucideIcon;
}

export const PracticeAreaBanner: React.FC<PracticeAreaBannerProps> = ({
    title,
    subtitle,
    backgroundImage,
    icon: Icon,
}) => {
    return (
        <section
            className="relative py-32 md:py-40 overflow-hidden"
            style={{
                background: `linear-gradient(135deg, rgba(26, 95, 122, 0.65) 0%, rgba(45, 138, 158, 0.60) 100%), url('${backgroundImage}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
            }}
        >
            {/* Decorative overlay pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.05) 35px, rgba(255,255,255,.05) 70px)`
                }}></div>
            </div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Icon */}
                    <div className="inline-flex p-6 mb-6 rounded-2xl bg-gradient-to-br from-amber-100/30 to-amber-200/20 backdrop-blur-sm border border-amber-200/40" style={{
                        background: 'linear-gradient(135deg, rgba(212, 197, 185, 0.3) 0%, rgba(232, 223, 214, 0.2) 100%)',
                        borderColor: 'rgba(212, 197, 185, 0.4)'
                    }}>
                        <Icon className="h-16 w-16" style={{ color: '#e8dfd6' }} />
                    </div>

                    {/* Title */}
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
                        {title}
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl md:text-2xl text-gray-100 mb-10 leading-relaxed">
                        {subtitle}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            className="px-8 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all"
                            style={{
                                backgroundColor: '#d4c5b9',
                                color: '#1a5f7a'
                            }}
                            asChild
                        >
                            <Link to="/contact">Consultation</Link>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-2 text-white hover:text-gray-900 px-8 py-6 text-lg font-semibold"
                            style={{
                                borderColor: 'white',
                                backgroundColor: 'transparent'
                            }}
                            asChild
                        >
                            <a href="tel:423-926-9421">Call (423) 926-9421</a>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Bottom wave decoration */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                    <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" />
                </svg>
            </div>
        </section>
    );
};
