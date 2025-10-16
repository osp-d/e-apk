'use client';

import { Button } from '@/src/shared/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <section className='relative min-h-screen flex overflow-hidden'>
      <div className='container flex min-w-full items-center px-4 z-30 relative bg-black/75 py-20 md:py-32 text-white'>
        <div className='mx-auto max-w-4xl text-center'>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='mb-6 text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl'
          >
            E-APK — единая цифровая платформа для школы
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className='mb-8 text-pretty text-lg text-white/80 md:text-xl'
          >
            Электронная столовая, СКУД/посещаемость и электронная библиотека — в
            одном решении. Родительский контроль, отчёты, push-уведомления и
            интеграция с ключевыми гос- и финтех-системами.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row'
          >
            <Button size='lg' className='w-full sm:w-auto' asChild>
              <a href='#demo'>Запросить демо</a>
            </Button>
            <Button
              size='lg'
              variant='outline'
              className='w-full sm:w-auto bg-transparent'
              asChild
            >
              <a href='#connect'>Подключить школу</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className='inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-sm font-medium text-primary'
          >
            <CheckCircle2 className='h-4 w-4' />
            Пилот запускается за 14 дней. Поддержка на каждом этапе.
          </motion.div>
        </div>
      </div>

      <video
        autoPlay
        muted
        loop
        className='absolute z-10 w-auto max-w-none min-w-full min-h-full'
      >
        <source src='./videos/landing-hero-section.mp4' type='video/mp4' />
      </video>
    </section>
  );
}
