import Link from 'next/link';

export function Footer() {
  return (
    // <footer className='border-t bg-muted/30 py-12'>
    //   <div className='container mx-auto px-4'>
    //     <div className='mx-auto max-w-6xl'>
    //       <div className='mb-8 flex flex-col items-center justify-between gap-4 md:flex-row'>
    //         <div className='flex items-center gap-2'>
    //           <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-primary'>
    //             <span className='text-xl font-bold text-primary-foreground'>
    //               E
    //             </span>
    //           </div>
    //           <span className='text-xl font-bold'>E-APK</span>
    //         </div>

    //         <nav className='flex flex-wrap justify-center gap-6'>
    //           <Link
    //             href='#products'
    //             className='text-sm text-muted-foreground hover:text-primary'
    //           >
    //             Продукты
    //           </Link>
    //           <Link
    //             href='#integrations'
    //             className='text-sm text-muted-foreground hover:text-primary'
    //           >
    //             Интеграции
    //           </Link>
    //           <Link
    //             href='#cases'
    //             className='text-sm text-muted-foreground hover:text-primary'
    //           >
    //             Кейсы
    //           </Link>
    //           <Link
    //             href='#faq'
    //             className='text-sm text-muted-foreground hover:text-primary'
    //           >
    //             FAQ
    //           </Link>
    //           <Link
    //             href='#contacts'
    //             className='text-sm text-muted-foreground hover:text-primary'
    //           >
    //             Контакты
    //           </Link>
    //         </nav>
    //       </div>

    //       <div className='border-t pt-8 text-center'>
    //         <p className='mb-2 text-sm text-muted-foreground'>
    //           © E-APK, 2025. Все права защищены.
    //         </p>
    //         <p className='mb-2 text-sm text-muted-foreground'>
    //           Обработка данных осуществляется с соблюдением требований ИБ.
    //         </p>
    //         <div className='flex flex-wrap items-center justify-center gap-4'>
    //           <Link
    //             href='#'
    //             className='text-sm text-muted-foreground hover:text-primary'
    //           >
    //             Политика конфиденциальности
    //           </Link>
    //           <span className='text-muted-foreground'>•</span>
    //           <Link
    //             href='#'
    //             className='text-sm text-muted-foreground hover:text-primary'
    //           >
    //             Договор оферты
    //           </Link>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </footer>

    <footer className='bg-muted/30 border-t py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        <div className='grid md:grid-cols-4 gap-8 mb-8'>
          <div>
            <h3 className='font-bold text-xl mb-4'>E-APK</h3>
            <p className='text-slate-400 text-sm'>
              Единая цифровая платформа для школ Казахстана
            </p>
          </div>

          <div>
            <h4 className='font-semibold mb-4'>Продукты</h4>
            <ul className='space-y-2 text-sm text-slate-400'>
              <li>
                <Link href='https://e-ashana.kz'>E-ASHANA — Столовая</Link>
              </li>
              <li>
                <Link href='https://e-basqaru.kz'>E-BASQARU — СКУД</Link>
              </li>
              <li>
                <Link href='https://e-kitaphana.kz'>
                  E-KITAPHANA — Библиотека
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='font-semibold mb-4'>Компания</h4>
            <ul className='space-y-2 text-sm text-slate-400'>
              <li>
                <Link href='#products'>О платформе</Link>
              </li>
              <li>
                <Link href='#products'>Безопасность</Link>
              </li>
              <li>
                <Link href='#products'>Интеграции</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='font-semibold mb-4'>Сертификаты</h4>
            <ul className='space-y-2 text-sm text-slate-400'>
              <li>ISO/IEC 27001:2013</li>
              <li>Лицензия КНБ РК</li>
              <li>Протоколы Минцифры РК</li>
            </ul>
          </div>
        </div>

        <div className='pt-8 border-t border-slate-800 text-center text-sm text-slate-400'>
          <p>© 2025 E-APK. Все права защищены. Республика Казахстан</p>
        </div>
      </div>
    </footer>
  );
}
