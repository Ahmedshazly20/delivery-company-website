"use client";
import { motion } from 'framer-motion';
import { Truck, Store, Clock, CreditCard } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';

export default function Services() {
  const { t, isRTL } = useLanguage();

  const services = [
    {
      icon: Truck,
      title: t('localDelivery'),
      description: t('localDeliveryDesc'),
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      icon: Store,
      title: t('ecommerceShipping'),
      description: t('ecommerceShippingDesc'),
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      icon: Clock,
      title: t('sameDayDelivery'),
      description: t('sameDayDeliveryDesc'),
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      icon: CreditCard,
      title: t('cashOnDelivery'),
      description: t('cashOnDeliveryDesc'),
      color: 'text-orange-600',
      bg: 'bg-orange-50'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} sm:text-center`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {t('ourServices')}
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow duration-300 group">
                <div className={`inline-flex items-center justify-center w-12 h-12 ${service.bg} ${service.color} rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className={`text-lg font-semibold text-gray-800 mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {service.title}
                </h3>
                <p className={`text-gray-600 leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                  {service.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}