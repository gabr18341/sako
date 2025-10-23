import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';
import { PageTitle } from '@/components/SectionTitle';
import SectionTitle from '@/components/SectionTitle';
import Card from '@/components/Card';
import MediaGallery from '@/components/MediaGallery';
import { Palette, Brush, Camera, Scissors } from 'lucide-react';

export default function StudioPage() {
  const t = useTranslations();

  const artCategories = [
    {
      title: 'الفن التشكيلي',
      description: 'لوحات ومنحوتات تجسد التراث والحداثة',
      image: '/images/visual-art.svg',
      category: 'تشكيلي',
      href: '/studio/visual-art'
    },
    {
      title: 'التصوير الفوتوغرافي',
      description: 'صور تحكي قصص الثقافة والحياة',
      image: '/images/photography.svg',
      category: 'تصوير',
      href: '/studio/photography'
    },
    {
      title: 'الفنون الرقمية',
      description: 'إبداعات رقمية تمزج بين التقليد والتكنولوجيا',
      image: '/images/digital-art.svg',
      category: 'رقمي',
      href: '/studio/digital-art'
    }
  ];

  const galleryItems = [
    {
      type: 'image',
      src: '/images/gallery/art1.svg',
      alt: 'Traditional Calligraphy',
      title: 'فن الخط العربي المعاصر'
    },
    {
      type: 'image',
      src: '/images/gallery/art2.svg',
      alt: 'Korean Pottery',
      title: 'الفخار الكوري التقليدي'
    },
    {
      type: 'image',
      src: '/images/gallery/art3.svg',
      alt: 'Mixed Media Art',
      title: 'فن الوسائط المختلطة'
    },
    {
      type: 'video',
      src: '/videos/art-process.mp4',
      poster: '/images/gallery/art4.svg',
      title: 'عملية الإبداع الفني'
    },
    {
      type: 'image',
      src: '/images/gallery/art5.svg',
      alt: 'Cultural Fusion Art',
      title: 'فن الاندماج الثقافي'
    },
    {
      type: 'image',
      src: '/images/gallery/art6.svg',
      alt: 'Contemporary Sculpture',
      title: 'النحت المعاصر'
    }
  ];

  const featuredArtists = [
    {
      name: 'أحمد ماطر',
      specialty: 'فن معاصر',
      description: 'فنان سعودي معاصر يستكشف الهوية والتراث',
      image: '/images/ahmed-mater.svg',
      works: 12
    },
    {
      name: 'Lee Ufan',
      specialty: 'فن تجريدي',
      description: 'فنان كوري رائد في الفن التجريدي المعاصر',
      image: '/images/lee-ufan.svg',
      works: 8
    },
    {
      name: 'منيرة الصولي',
      specialty: 'فن تركيبي',
      description: 'فنانة سعودية تعمل في الفن التركيبي والفيديو',
      image: '/images/munira-alsolh.svg',
      works: 15
    }
  ];

  return (
    <PageLayout>
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageTitle
            title="استوديو SAKO"
            subtitle="الفن والإبداع"
            description="مساحة إبداعية تجمع الفنانين السعوديين والكوريين لإنتاج أعمال فنية مشتركة"
            breadcrumbs={[
              { label: 'الرئيسية', href: '/' },
              { label: 'استوديو SAKO', href: '/studio' }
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
                title="مساحة للإبداع المشترك"
                description="استوديو SAKO هو مساحة إبداعية تهدف إلى تسهيل التعاون الفني بين الفنانين السعوديين والكوريين، حيث يلتقي التراث بالحداثة والشرق بالشرق"
              />
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Palette className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">التعبير الفني</h3>
                    <p className="text-gray-600">نوفر منصة للفنانين للتعبير عن رؤيتهم الثقافية</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Brush className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">التعاون الإبداعي</h3>
                    <p className="text-gray-600">نشجع المشاريع الفنية المشتركة بين الثقافتين</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Camera className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">التوثيق البصري</h3>
                    <p className="text-gray-600">نوثق رحلة الإبداع والتبادل الثقافي بصرياً</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-8 text-white relative overflow-hidden">
                {/* Art Tools Animation */}
                <div className="absolute inset-0 opacity-10">
                  <Palette className="absolute top-4 left-4 w-12 h-12 animate-spin" style={{animationDuration: '10s'}} />
                  <Brush className="absolute top-8 right-8 w-10 h-10 animate-bounce" />
                  <Camera className="absolute bottom-8 left-8 w-14 h-14 animate-pulse" />
                  <Scissors className="absolute bottom-4 right-4 w-8 h-8 animate-bounce delay-300" />
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
                  <Palette className="w-16 h-16 mb-6 text-yellow-300" />
                  <h3 className="text-2xl font-bold mb-4">استوديو SAKO</h3>
                  <p className="text-lg opacity-90 mb-6">حيث يولد الإبداع من التلاقي الثقافي</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-center">
                      <div className="text-2xl font-bold">50+</div>
                      <div className="opacity-75">عمل فني</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">25+</div>
                      <div className="opacity-75">فنان</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">10+</div>
                      <div className="opacity-75">معرض</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">5+</div>
                      <div className="opacity-75">تعاون</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Art Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أنواع الفنون"
            description="استكشف مختلف أنواع الفنون المعروضة في الاستوديو"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artCategories.map((category, index) => (
              <Card
                key={index}
                title={category.title}
                description={category.description}
                image={category.image}
                category={category.category}
                href={category.href}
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
            description="تعرف على الفنانين الذين يساهمون في إثراء استوديو SAKO"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArtists.map((artist, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-square bg-gray-200 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm opacity-75">{artist.specialty}</div>
                    <div className="text-lg font-bold">{artist.name}</div>
                    <div className="text-xs opacity-75 mt-1">{artist.works} أعمال</div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600">{artist.description}</p>
                  <button className="mt-4 text-orange-600 hover:text-orange-700 font-medium">
                    عرض الأعمال ←
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Art Gallery */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="معرض الأعمال الفنية"
            description="مجموعة مختارة من الأعمال الفنية المميزة في الاستوديو"
            className="mb-12"
          />

          <MediaGallery items={galleryItems} />
        </div>
      </section>

      {/* Workshop Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="ورش العمل الفنية"
            description="انضم إلى ورش العمل التفاعلية وتعلم تقنيات فنية جديدة"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-xl p-8">
              <div className="flex items-center mb-4">
                <Brush className="w-8 h-8 text-orange-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900">ورشة الرسم التقليدي</h3>
              </div>
              <p className="text-gray-600 mb-6">تعلم تقنيات الرسم التقليدي السعودي والكوري</p>
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  <div>المدة: 3 ساعات</div>
                  <div>المستوى: مبتدئ</div>
                </div>
                <button className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                  سجل الآن
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-8">
              <div className="flex items-center mb-4">
                <Camera className="w-8 h-8 text-blue-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900">ورشة التصوير الثقافي</h3>
              </div>
              <p className="text-gray-600 mb-6">اكتشف فن التصوير الثقافي وتوثيق التراث</p>
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  <div>المدة: 4 ساعات</div>
                  <div>المستوى: متوسط</div>
                </div>
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  سجل الآن
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            انضم إلى مجتمع الفنانين
          </h2>
          <p className="text-xl mb-8 opacity-90">
            هل أنت فنان أو محب للفن؟ شارك إبداعاتك واكتشف مواهب جديدة
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-orange-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200">
              عرض أعمالك
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-orange-600 transition-all duration-200">
              تصفح المعرض
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}