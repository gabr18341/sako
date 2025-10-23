import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';
import { HeroTitle } from '@/components/SectionTitle';
import SectionTitle from '@/components/SectionTitle';
import Card, { SmallCard } from '@/components/Card';
import { 
  Heart, 
  Music, 
  Palette, 
  Coffee, 
  BookOpen, 
  Library, 
  Newspaper, 
  Video, 
  Users 
} from 'lucide-react';

export default function HomePage() {
  const t = useTranslations();

  const sections = [
    {
      id: 'culture',
      title: t('navigation.culture'),
      description: 'استكشف التراث الثقافي الغني للسعودية وكوريا',
      icon: <Heart className="w-6 h-6 text-blue-600" />,
      href: '/culture'
    },
    {
      id: 'rhythm',
      title: t('navigation.rhythm'),
      description: 'اكتشف الإيقاعات الموسيقية المتنوعة',
      icon: <Music className="w-6 h-6 text-blue-600" />,
      href: '/rhythm'
    },
    {
      id: 'studio',
      title: t('navigation.studio'),
      description: 'معرض للفنون والإبداعات المشتركة',
      icon: <Palette className="w-6 h-6 text-blue-600" />,
      href: '/studio'
    },
    {
      id: 'flavors',
      title: t('navigation.flavors'),
      description: 'رحلة في عالم النكهات والمأكولات',
      icon: <Coffee className="w-6 h-6 text-blue-600" />,
      href: '/flavors'
    },
    {
      id: 'language',
      title: t('navigation.language'),
      description: 'تعلم اللغات وفرص الدراسة',
      icon: <BookOpen className="w-6 h-6 text-blue-600" />,
      href: '/language'
    },
    {
      id: 'library',
      title: t('navigation.library'),
      description: 'مكتبة رقمية شاملة',
      icon: <Library className="w-6 h-6 text-blue-600" />,
      href: '/library'
    },
    {
      id: 'news',
      title: t('navigation.news'),
      description: 'آخر الأخبار والتطورات',
      icon: <Newspaper className="w-6 h-6 text-blue-600" />,
      href: '/news'
    },
    {
      id: 'content',
      title: t('navigation.content'),
      description: 'منصة لصناعة المحتوى الإبداعي',
      icon: <Video className="w-6 h-6 text-blue-600" />,
      href: '/content'
    },
    {
      id: 'partners',
      title: t('navigation.partners'),
      description: 'شركاؤنا في رحلة التبادل الثقافي',
      icon: <Users className="w-6 h-6 text-blue-600" />,
      href: '/partners'
    }
  ];

  const featuredContent = [
    {
      title: 'التراث السعودي في عيون كورية',
      description: 'رحلة استكشافية للتراث السعودي من منظور كوري معاصر',
      image: '/images/saudi-heritage.svg',
      category: 'ثقافة',
      date: '15 ديسمبر 2024',
      readTime: '5',
      href: '/culture/saudi-heritage'
    },
    {
      title: 'K-Pop يلتقي بالموسيقى العربية',
      description: 'تجربة موسيقية فريدة تجمع بين الإيقاعات الكورية والعربية',
      image: '/images/music-fusion.svg',
      category: 'موسيقى',
      date: '12 ديسمبر 2024',
      readTime: '7',
      href: '/rhythm/music-fusion'
    },
    {
      title: 'فن الخط العربي والكوري',
      description: 'مقارنة فنية بين جماليات الخط العربي والكوري',
      image: '/images/calligraphy.svg',
      category: 'فن',
      date: '10 ديسمبر 2024',
      readTime: '6',
      href: '/studio/calligraphy'
    }
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-yellow-50 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-600 rounded-full"></div>
          <div className="absolute top-40 right-32 w-24 h-24 bg-yellow-500 rounded-full"></div>
          <div className="absolute bottom-32 left-1/3 w-20 h-20 bg-pink-500 rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-28 h-28 bg-blue-600 rounded-full"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <HeroTitle
            title={t('hero.title')}
            subtitle={t('hero.subtitle')}
            description={t('hero.description')}
          />
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl">
              استكشف المحتوى
            </button>
            <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200">
              تعرف على SAKO
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title={t('about.title')}
            description="منصة رقمية تهدف إلى بناء جسور التواصل الثقافي والمعرفي بين المملكة العربية السعودية وجمهورية كوريا الجنوبية"
            className="mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">1</span>
                  </div>
                  {t('about.vision.title')}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t('about.vision.content')}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">2</span>
                  </div>
                  {t('about.mission.title')}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t('about.mission.content')}
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-600 to-yellow-500 rounded-2xl p-8 text-white">
                <div className="h-full flex flex-col justify-center items-center text-center">
                  <div className="text-6xl font-bold mb-4">SAKO</div>
                  <div className="text-xl mb-6">جسر ثقافي سعودي كوري</div>
                  <div className="flex space-x-4">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">🇸🇦</span>
                    </div>
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">🤝</span>
                    </div>
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">🇰🇷</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="استكشف أقسام SAKO"
            description="تصفح مجموعة متنوعة من المحتوى الثقافي والتعليمي والترفيهي"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section) => (
              <SmallCard
                key={section.id}
                title={section.title}
                description={section.description}
                href={section.href}
                icon={section.icon}
                className="hover:scale-105 transition-transform duration-200"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="المحتوى المميز"
            description="اكتشف أحدث المقالات والقصص المميزة"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredContent.map((content, index) => (
              <Card
                key={index}
                title={content.title}
                description={content.description}
                image={content.image}
                category={content.category}
                date={content.date}
                readTime={content.readTime}
                href={content.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ابق على اطلاع بآخر المستجدات
          </h2>
          <p className="text-xl mb-8 opacity-90">
            اشترك في نشرتنا الإخبارية لتصلك أحدث المقالات والفعاليات الثقافية
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button className="px-6 py-3 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition-colors duration-200">
              اشترك
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}