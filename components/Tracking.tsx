"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, Truck, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Tracking() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const { t, isRTL } = useLanguage();

  const handleTrack = () => {
    if (trackingNumber) {
      setIsTracking(true);
      // Simulate API call
      setTimeout(() => {
        setIsTracking(false);
      }, 2000);
    }
  };

  const trackingSteps = [
    { icon: Package, label: isRTL ? 'تم الاستلام' : 'Picked Up', status: 'completed' },
    { icon: Truck, label: isRTL ? 'في الطريق' : 'In Transit', status: 'active' },
    { icon: CheckCircle, label: isRTL ? 'تم التسليم' : 'Delivered', status: 'pending' }
  ];

  return (
    <section id="tracking" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} sm:text-center`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {t('trackOrderTitle')}
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="p-8">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="text"
                  placeholder={t('trackingPlaceholder')}
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="flex-1"
                />
                <Button
                  onClick={handleTrack}
                  disabled={!trackingNumber || isTracking}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Search className="h-4 w-4 mr-2" />
                  {isTracking ? (isRTL ? 'جاري التتبع...' : 'Tracking...') : t('trackNow')}
                </Button>
              </div>

              {(trackingNumber && !isTracking) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.5 }}
                  className="mt-8"
                >
                  <div className="flex justify-between items-center mb-8">
                    {trackingSteps.map((step, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                          step.status === 'completed' ? 'bg-green-500 text-white' :
                          step.status === 'active' ? 'bg-blue-500 text-white' :
                          'bg-gray-200 text-gray-500'
                        }`}>
                          <step.icon className="h-6 w-6" />
                        </div>
                        <span className={`text-sm font-medium ${
                          step.status === 'completed' || step.status === 'active' ? 'text-gray-800' : 'text-gray-500'
                        }`}>
                          {step.label}
                        </span>
                        {index < trackingSteps.length - 1 && (
                          <div className={`absolute w-full h-0.5 mt-6 ${
                            step.status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
                          }`} style={{ left: '50%', width: '100%', zIndex: -1 }} />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-blue-800 font-medium">
                      {isRTL ? 
                        `طلبك رقم ${trackingNumber} في الطريق إليك ومن المتوقع وصوله غداً` :
                        `Your order ${trackingNumber} is on the way and expected to arrive tomorrow`
                      }
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}