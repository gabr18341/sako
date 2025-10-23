import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';
import { PageTitle } from '@/components/SectionTitle';
import SectionTitle from '@/components/SectionTitle';
import Card from '@/components/Card';
import MediaGallery from '@/components/MediaGallery';
import { Music, Headphones, Radio, Mic } from 'lucide-react';

export default function RhythmPage() {
  const t = useTranslations();

  const musicGenres = [
    {
      title: 'الموسيقى التقليدية السعودية',
      description: 'استكشف الألحان التراثية والإيقاعات الأصيلة للمملكة',
      image: '/images/saudi-music.svg',
      category: 'تراثي',
      href: '/rhythm/traditional-saudi'
    },
    {
      title: 'K-Pop والموسيقى الكورية',
      description: 'عالم الموسيقى الكورية المعاصرة وتأثيرها العالمي',
      image: '/images/kpop.svg',
      category: 'معاصر',
      href: '/rhythm/kpop'
    },
    {
      title: 'الاندماج الموسيقي',
      description: 'تجارب موسيقية فريدة تجمع بين الثقافتين',
      image: '/images/fusion-music.svg',
      category: 'اندماج',
      href: '/rhythm/fusion'
    }
  ];

  const audioContent = [
    {
      type: 'audio',
      src: '/audio/traditional-saudi.mp3',
      poster: '/images/audio/saudi-traditional.jpg',
      title: 'مقطوعة تراثية سعودية'
    },
    {
      type: 'audio',
      src: '/audio/kpop-sample.mp3',
      poster: '/images/audio/kpop-sample.jpg',
      title: 'عينة من الموسيقى الكورية'
    },
    {
      type: 'video',
      src: '/videos/music-collaboration.mp4',
      poster: '/images/video/collaboration.jpg',
      title: 'تعاون موسيقي سعودي كوري'
    },
    {
      type: 'audio',
      src: '/audio/fusion-track.mp3',
      poster: '/images/audio/fusion.jpg',
      title: 'مقطوعة اندماج ثقافي'
    }
  ];

  const featuredArtists = [
    {
      name: 'محمد عبده',
      description: 'فنان الجزيرة العربية',
      image: '/images/artists/mohammed-abdu.jpg',
      genre: 'تراثي'
    },
    {
      name: 'BTS',
      description: 'فرقة K-Pop العالمية',
      image: '/images/artists/bts.jpg',
      genre: 'K-Pop'
    },
    {
      name: 'راشد الماجد',
      description: 'صوت الخليج الذهبي',
      image: '/images/artists/rashed-almajed.jpg',
      genre: 'خليجي'
    }
  ];

  return (
    <PageLayout>
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageTitle
            title="إيقاع SAKO"
            subtitle="الموسيقى والإيقاع"
            description="رحلة في عالم الموسيقى السعودية والكورية وتجارب الاندماج الفني"
            breadcrumbs={[
              { label: 'الرئيسية', href: '/' },
              { label: 'إيقاع SAKO', href: '/rhythm' }
            ]}
          />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-white relative overflow-hidden">
                {/* Musical Notes Animation */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 text-4xl animate-bounce">♪</div>
                  <div className="absolute top-12 right-8 text-3xl animate-pulse">♫</div>
                  <div className="absolute bottom-8 left-12 text-5xl animate-bounce delay-300">♪</div>
                  <div className="absolute bottom-4 right-4 text-2xl animate-pulse delay-500">♫</div>
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
                  <Music className="w-16 h-16 mb-6 text-yellow-300" />
                  <h3 className="text-2xl font-bold mb-4">إيقاع SAKO</h3>
                  <p className="text-lg opacity-90 mb-6">حيث تتلاقى الألحان وتتناغم الثقافات</p>
                  <div className="flex space-x-6">
                    <div className="text-center">
                      <Headphones className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">استمع</div>
                    </div>
                    <div className="text-center">
                      <Mic className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">شارك</div>
                    </div>
                    <div className="text-center">
                      <Radio className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">اكتشف</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle
                title="لغة الموسيقى العالمية"
                description="الموسيقى لغة عالمية تتجاوز الحدود وتربط بين القلوب. هنا نستكشف التراث الموسيقي الغني للمملكة العربية السعودية والإبداع الموسيقي المعاصر لكوريا الجنوبية"
              />
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Music className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">التراث الموسيقي</h3>
                    <p className="text-gray-600">نحتفي بالموسيقى التراثية السعودية وتاريخها العريق</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Headphones className="w-6 h-6 text-pink-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">الموسيقى المعاصرة</h3>
                    <p className="text-gray-600">نستكشف عالم K-Pop والموسيقى الكورية المعاصرة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Radio className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">الاندماج الفني</h3>
                    <p className="text-gray-600">نشجع التجارب الموسيقية التي تجمع بين الثقافتين</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Music Genres */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أنواع موسيقية متنوعة"
            description="استكشف مختلف الأنواع الموسيقية من التراثي إلى المعاصر"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {musicGenres.map((genre, index) => (
              <Card
                key={index}
                title={genre.title}
                description={genre.description}
                image={genre.image}
                category={genre.category}
                href={genre.href}
                variant="featured"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artists */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="فنانون مميزون"
            description="تعرف على الفنانين الذين يمثلون روح الموسيقى في كلا البلدين"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArtists.map((artist, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-square bg-gray-200 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm opacity-75">{artist.genre}</div>
                    <div className="text-lg font-bold">{artist.name}</div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600">{artist.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audio Gallery */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="معرض الصوتيات"
            description="استمع إلى مجموعة متنوعة من المقطوعات الموسيقية والتسجيلات"
            className="mb-12"
          />

          <MediaGallery items={audioContent} />
        </div>
      </section>

      {/* Music Stats */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">إيقاع SAKO في أرقام</h2>
            <p className="text-xl opacity-90">إحصائيات تعكس تأثير الموسيقى في التبادل الثقافي</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">100+</div>
              <div className="text-lg opacity-75">مقطوعة موسيقية</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <div className="text-lg opacity-75">فنان مشارك</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">25+</div>
              <div className="text-lg opacity-75">تعاون فني</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">10K+</div>
              <div className="text-lg opacity-75">مستمع نشط</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            شارك في صنع الإيقاع
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            هل أنت موسيقي أو محب للموسيقى؟ انضم إلينا في رحلة الإبداع الموسيقي
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors duration-200">
              شارك موسيقاك
            </button>
            <button className="px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-200">
              انضم للمجتمع
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}