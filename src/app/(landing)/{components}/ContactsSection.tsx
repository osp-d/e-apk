import { Card, CardContent } from '@/src/shared/ui/card';
import { Mail, Phone, Globe, MapPin, ExternalLink } from 'lucide-react';
import { ScrollAnimation } from './ScrollAnimation';

const contacts = [
  {
    icon: Mail,
    label: 'E-mail',
    value: 'info@e-ashana.kz',
    href: 'mailto:info@e-ashana.kz',
    description: 'Напишите нам на почту',
  },
  {
    icon: Phone,
    label: 'Телефоны',
    values: ['+7 707 506 0283', '+7 778 222 2283', '+7 775 673 3025'],
    href: 'tel:+77075060283',
    description: 'Позвоните нам в рабочее время',
  },
  {
    icon: MapPin,
    label: 'Адрес',
    value: 'Казахстан, г. Алматы',
    href: '#',
    description: 'Наш офис',
  },
];

const websites = [
  {
    name: 'e-ashana.kz',
    url: 'https://e-ashana.kz',
    description: 'Электронная столовая',
    color: 'bg-green-500/10 hover:bg-green-500/20 border-green-500/20',
  },
  {
    name: 'e-basqaru.kz',
    url: 'https://e-basqaru.kz',
    description: 'Система управления',
    color: 'bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/20',
  },
  {
    name: 'e-kitaphana.kz',
    url: 'https://e-kitaphana.kz',
    description: 'Электронная библиотека',
    color: 'bg-purple-500/10 hover:bg-purple-500/20 border-purple-500/20',
  },
];

export function ContactsSection() {
  return (
    <section
      id='contacts'
      className='py-16 md:py-24 bg-gradient-to-b from-background to-muted/30'
    >
      <div className='container mx-auto px-4'>
        <ScrollAnimation>
          <h2 className='mb-4 text-balance text-center text-3xl font-bold md:text-4xl'>
            Свяжитесь с нами
          </h2>
          <p className='mb-12 text-center text-lg text-muted-foreground max-w-2xl mx-auto'>
            Свяжитесь с нами любым удобным способом
          </p>
        </ScrollAnimation>

        <div className='mx-auto max-w-6xl space-y-8'>
          <div className='grid gap-6 md:grid-cols-3'>
            {contacts.map((contact, index) => (
              <ScrollAnimation key={contact.label} delay={0.3 + index * 0.1}>
                <Card className='border-2 hover:border-primary/50 transition-all h-full'>
                  <CardContent className='p-6 text-center'>
                    <div className='flex justify-center mb-4'>
                      <div className='flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10'>
                        <contact.icon className='h-8 w-8 text-primary' />
                      </div>
                    </div>
                    <h4 className='font-bold text-lg mb-2'>{contact.label}</h4>
                    <p className='text-xs text-muted-foreground mb-4'>
                      {contact.description}
                    </p>
                    {contact.values ? (
                      <div className='space-y-2'>
                        {contact.values.map((val) => (
                          <a
                            key={val}
                            href={`tel:${val.replace(/\s/g, '')}`}
                            className='block text-sm font-medium hover:text-primary transition-colors'
                          >
                            {val}
                          </a>
                        ))}
                      </div>
                    ) : (
                      <a
                        href={contact.href}
                        className='text-sm font-medium hover:text-primary transition-colors inline-block'
                      >
                        {contact.value}
                      </a>
                    )}
                  </CardContent>
                </Card>
              </ScrollAnimation>
            ))}
          </div>

          <ScrollAnimation delay={0.6}>
            <Card className='border-2'>
              <CardContent className='p-8'>
                <div className='flex items-center gap-3 mb-6'>
                  <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10'>
                    <Globe className='h-6 w-6 text-primary' />
                  </div>
                  <div>
                    <h3 className='text-xl font-bold'>Наши продукты</h3>
                    <p className='text-sm text-muted-foreground'>
                      Посетите сайты наших решений
                    </p>
                  </div>
                </div>
                <div className='grid gap-4 md:grid-cols-3'>
                  {websites.map((site, index) => (
                    <ScrollAnimation key={site.name} delay={0.7 + index * 0.1}>
                      <a
                        href={site.url}
                        target='_blank'
                        rel='noopener noreferrer'
                        className={`flex flex-col rounded-xl border-2 p-5 transition-all hover:shadow-md h-full group ${site.color}`}
                      >
                        <div className='flex items-start justify-between mb-3'>
                          <Globe className='h-5 w-5 text-primary' />
                          <ExternalLink className='h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity' />
                        </div>
                        <div className='font-bold text-lg mb-1'>
                          {site.name}
                        </div>
                        <div className='text-sm text-muted-foreground'>
                          {site.description}
                        </div>
                      </a>
                    </ScrollAnimation>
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
