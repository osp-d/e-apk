import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/src/shared/ui/card';
import { Button } from '@/src/shared/ui/button';
import { UtensilsCrossed, Shield, BookOpen, ExternalLink } from 'lucide-react';
import { ScrollAnimation } from '@/src/app/(landing)/{components}/ScrollAnimation';
import Arrows from '@/public/arrows.svg';
import Image from 'next/image';

const products = [
  {
    icon: UtensilsCrossed,
    title: 'E-ASHANA',
    subtitle: 'Электронная столовая',
    description:
      'Учёт бесплатного питания, безналичный расчёт, родительский контроль, интеграция с «Социальным кошельком».',
    link: 'https://e-ashana.kz',
    color: 'text-primary',
  },
  {
    icon: Shield,
    title: 'E-BASQARU',
    subtitle: 'СКУД и посещаемость',
    description:
      'Face ID / IC-карта / QR, учёт рабочего времени сотрудников и посещаемости занятий, история и отчёты.',
    link: 'https://e-basqaru.kz',
    color: 'text-primary',
  },
  {
    icon: BookOpen,
    title: 'E-KITAPHANA',
    subtitle: 'Электронная библиотека',
    description:
      'База книжного фонда, учёт движения книг, push-отчёты и родительский контроль.',
    link: 'https://e-kitaphana.kz',
    color: 'text-primary',
  },
];

export function ProductsSection() {
  return (
    <section id='products' className='bg-muted/30 py-16 md:py-24'>
      <div className='container mx-auto px-4'>
        <div className='mx-auto max-w-6xl'>
          <ScrollAnimation>
            <h2 className='mb-4 text-balance text-center text-3xl font-bold md:text-4xl'>
              Продукты
            </h2>
            <p className='mb-12 text-center text-muted-foreground'>
              Три решения в единой экосистеме
            </p>
          </ScrollAnimation>

          <ScrollAnimation delay={0.1}>
            <div className='mx-auto md:flex justify-center hidden'>
              <div
                id='e-apk-center'
                className='flex h-24 w-24 items-center justify-center rounded-xl border-2 border-primary bg-background shadow-lg'
              >
                <span className='text-xl font-bold text-primary'>E-APK</span>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={0.1}>
            <Image
              src={Arrows}
              className='z-50 w-full pl-[154px] pr-36 md:block hidden'
              alt='arrows'
            />
          </ScrollAnimation>

          <div className='grid gap-6 md:grid-cols-3'>
            {products.map((product, index) => (
              <ScrollAnimation key={product.title} delay={index * 0.1}>
                <Card className='h-full transition-shadow hover:shadow-lg'>
                  <CardHeader>
                    <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10'>
                      <product.icon className={`h-6 w-6 ${product.color}`} />
                    </div>
                    <CardTitle className='text-xl'>{product.title}</CardTitle>
                    <CardDescription className='font-medium'>
                      {product.subtitle}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className='mb-4 text-sm text-muted-foreground'>
                      {product.description}
                    </p>
                    <Button
                      variant='outline'
                      size='sm'
                      className='w-full bg-transparent'
                      asChild
                    >
                      <a
                        href={product.link}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        Подробнее <ExternalLink className='ml-2 h-4 w-4' />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
