import Link from 'next/link';

export function Footer() {
  return (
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
