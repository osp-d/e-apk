import { Card, CardContent } from '@/src/shared/ui/card';
import { ScrollAnimation } from '@/src/app/(landing)/{components}/ScrollAnimation';
import BilimlandLogo from '@/public/logos/bilimland-logo.png';
import EgovLogo from '@/public/logos/egov-logo.png';
import KaspiLogo from '@/public/logos/kaspi-logo.svg';
import SocialWalletLogo from '@/public/logos/social-wallet-logo.jpg';
import Image from 'next/image';

const integrations = [
  {
    name: 'ИС «Социальный кошелёк»',
    url: 'socialwallet.kz',
    description: 'Автоматизация учёта бесплатного и льготного питания',
    logo: SocialWalletLogo,
  },
  {
    name: 'ЦОР Bilimland.kz',
    url: 'bilimland.kz',
    description: 'Интеграция с цифровыми образовательными ресурсами',
    logo: BilimlandLogo,
  },
  {
    name: 'Электронное Правительство',
    url: 'egov.kz',
    description: 'Синхронизация с госуслугами и идентификация пользователей',
    logo: EgovLogo,
  },
  {
    name: 'Kaspi.kz',
    url: 'kaspi.kz',
    description: 'Быстрые и удобные платежи через крупнейший банк страны',
    logo: KaspiLogo,
  },
];

const benefits = [
  'Прозрачный учёт льгот и платежей',
  'Автоматизация отчётности',
  'Удобство для родителей',
  'Интеграция в единую цифровую экосистему РК',
];

export function IntegrationsSection() {
  return (
    <section id='integrations' className='py-16 md:py-24'>
      <div className='container mx-auto px-4'>
        <div className='mx-auto max-w-6xl'>
          <ScrollAnimation>
            <h2 className='mb-4 text-balance text-center text-3xl font-bold md:text-4xl'>
              Интеграции
            </h2>
            <p className='mb-12 text-center text-muted-foreground'>
              E-APK подключён к ключевым цифровым экосистемам Казахстана
            </p>
          </ScrollAnimation>

          <div className='mb-12 grid gap-6 md:grid-cols-2'>
            {integrations.map((integration, index) => (
              <ScrollAnimation key={integration.name} delay={index * 0.1}>
                <Card className='h-full'>
                  <CardContent className='p-6 mb-2 flex items-start gap-4'>
                    <a href={`https://${integration.url}`}>
                      <Image
                        src={integration.logo}
                        alt='company logo'
                        className='mt-1 size-10 shrink-0 rounded-full'
                      />
                    </a>

                    <div className='flex flex-col gap-2'>
                      <div>
                        <h3 className='font-bold'>{integration.name}</h3>
                        <a
                          className='text-sm text-muted-foreground'
                          href={`https://${integration.url}`}
                        >
                          ({integration.url})
                        </a>
                      </div>

                      <p className='text-sm text-muted-foreground'>
                        {integration.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </ScrollAnimation>
            ))}
          </div>

          <ScrollAnimation delay={0.3}>
            <Card className='bg-primary/5'>
              <CardContent className='p-8'>
                <h3 className='mb-6 text-xl font-bold'>
                  Что это даёт школам и акиматам:
                </h3>
                <div className='grid gap-3 sm:grid-cols-2'>
                  {benefits.map((benefit) => (
                    <div key={benefit} className='flex items-center gap-2'>
                      <div className='h-1.5 w-1.5 rounded-full bg-primary' />
                      <span className='text-sm'>{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
