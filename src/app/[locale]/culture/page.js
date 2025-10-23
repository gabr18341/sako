import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';
import { PageTitle } from '@/components/SectionTitle';
import SectionTitle from '@/components/SectionTitle';
import Card from '@/components/Card';
import MediaGallery from '@/components/MediaGallery';
import { Heart, Users, Globe, Star } from 'lucide-react';

export default function CulturePage() {
  const t = useTranslations();

  const culturalAspects = [
    {
      title: 'التراث السعودي',
      description: 'استكشف عمق التراث السعودي الأصيل وتقاليده العريقة',
      image: '/images/saudi-heritage.jpg',
      category: 'تراث',
      href: '/culture/saudi-heritage'
    },
    {
      title: 'الثقافة الكورية',
      description: 'تعرف على الثقافة الكورية المعاصرة وتقاليدها الفريدة',
      image: '/images/korean-culture.jpg',
      category: 'ثقافة',
      href: '/culture/korean-culture'
    },
    {
      title: 'التبادل الثقافي',
      description: 'قصص ملهمة عن التبادل الثقافي بين البلدين',
      image: '/images/cultural-exchange.jpg',
      category: 'تبادل',
      href: '/culture/exchange'
    }
  ];

  const galleryItems = [
    {
      type: 'image',
      src: '/images/gallery/culture1.jpg',
      alt: 'Traditional Saudi Architecture',
      title: 'العمارة السعودية التقليدية'
    },
    {
      type: 'image',
      src: '/images/gallery/culture2.jpg',
      alt: 'Korean Traditional Hanbok',
      title: 'الهانبوك الكوري التقليدي'
    },
    {
      type: 'image',
      src: '/images/gallery/culture3.jpg',
      alt: 'Cultural Festival',
      title: 'مهرجان ثقافي مشترك'
    },
    {
      type: 'video',
      src: '/videos/cultural-documentary.mp4',
      poster: '/images/gallery/culture4.jpg',
      title: 'وثائقي عن التبادل الثقافي'
    }
  ];

  return (
    <PageLayout>
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageTitle
            title="روح SAKO"
            subtitle="الثقافة والتراث"
            description="رحلة في عمق الثقافات السعودية والكورية وقصص التبادل الحضاري"
            breadcrumbs={[
              { label: 'الرئيسية', href: '/' },
              { label: 'روح SAKO', href: '/culture' }
            ]}
          />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title="جسر بين حضارتين"
                description="نؤمن بأن الثقافة هي الجسر الذي يربط بين الشعوب، وهنا نستكشف التراث الغني للمملكة العربية السعودية وجمهورية كوريا الجنوبية"
              />
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Heart className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">التراث الأصيل</h3>
                    <p className="text-gray-600">نحتفي بالتراث الأصيل لكلا البلدين ونسعى لحفظه ونقله للأجيال القادمة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Users className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">التبادل الثقافي</h3>
                    <p className="text-gray-600">نسهل التبادل الثقافي والمعرفي بين الشعبين السعودي والكوري</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Globe className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">الانفتاح العالمي</h3>
                    <p className="text-gray-600">نؤمن بأهمية الانفتاح على الثقافات العالمية مع الحفاظ على الهوية</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
                <div className="h-full flex flex-col justify-center items-center text-center">
                  <Star className="w-16 h-16 mb-6 text-yellow-300" />
                  <h3 className="text-2xl font-bold mb-4">روح SAKO</h3>
                  <p className="text-lg opacity-90">حيث تلتقي الثقافات وتتبادل الخبرات</p>
                  <div className="mt-6 flex space-x-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">2</div>
                      <div className="text-sm opacity-75">ثقافات</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">∞</div>
                      <div className="text-sm opacity-75">إمكانيات</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">1</div>
                      <div className="text-sm opacity-75">هدف</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Aspects */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="جوانب ثقافية متنوعة"
            description="استكشف مختلف جوانب الثقافة السعودية والكورية"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {culturalAspects.map((aspect, index) => (
              <Card
                key={index}
                title={aspect.title}
                description={aspect.description}
                image={aspect.image}
                category={aspect.category}
                href={aspect.href}
                variant="featured"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Media Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="معرض الثقافة"
            description="مجموعة من الصور والفيديوهات التي تجسد روح التبادل الثقافي"
            className="mb-12"
          />

          <MediaGallery items={galleryItems} />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            شارك في رحلة التبادل الثقافي
          </h2>
          <p className="text-xl mb-8 opacity-90">
            انضم إلينا في استكشاف الثقافات وبناء جسور التواصل بين الشعوب
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200">
              استكشف المزيد
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-200">
              شارك قصتك
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}