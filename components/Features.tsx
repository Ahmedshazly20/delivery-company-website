"use client";
import { motion } from 'framer-motion';
import { Zap, DollarSign, MapPin, Headphones } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Features() {
  const { t, isRTL } = useLanguage();

  const features = [
    {
      icon: Zap,
      title: t('fastDelivery'),
      description: t('fastDeliveryDesc'),
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      icon: DollarSign,
      title: t('affordablePricing'),
      description: t('affordablePricingDesc'),
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      icon: MapPin,
      title: t('nationwideCoverage'),
      description: t('nationwideCoverageDesc'),
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      icon: Headphones,
      title: t('support24'),
      description: t('support24Desc'),
      color: 'text-orange-600',
      bg: 'bg-orange-50'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} sm:text-center`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {t('whyChooseUs')}
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.bg} ${feature.color} rounded-full mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}