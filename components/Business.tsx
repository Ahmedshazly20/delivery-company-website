"use client";
import { motion } from 'framer-motion';
import { Building, Users, TrendingUp, Shield } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Business() {
  const { t, isRTL } = useLanguage();

  const businessFeatures = [
    {
      icon: Building,
      title: isRTL ? 'حلول للشركات' : 'Business Solutions',
      description: isRTL ? 'خدمات مخصصة للشركات والمؤسسات' : 'Tailored services for companies and institutions'
    },
    {
      icon: Users,
      title: isRTL ? 'فريق مخصص' : 'Dedicated Team',
      description: isRTL ? 'مدير حساب مخصص لمتابعة طلباتك' : 'Dedicated account manager for your orders'
    },
    {
      icon: TrendingUp,
      title: isRTL ? 'أسعار تنافسية' : 'Competitive Rates',
      description: isRTL ? 'خصومات خاصة للشحنات بالجملة' : 'Special discounts for bulk shipments'
    },
    {
      icon: Shield,
      title: isRTL ? 'ضمان الجودة' : 'Quality Assurance',
      description: isRTL ? 'ضمان وصول الطلبات في الوقت المحدد' : 'Guaranteed on-time delivery'
    }
  ];

  return (
    <section id="business" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} sm:text-center`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {t('forBusinessesTitle')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            {t('forBusinessesDesc')}
          </p>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {businessFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full text-center hover:shadow-lg transition-shadow duration-300">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 text-blue-600 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
            {t('getBusinessPlan')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}