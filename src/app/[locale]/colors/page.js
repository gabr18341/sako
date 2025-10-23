import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';
import { PageTitle } from '@/components/SectionTitle';
import SectionTitle from '@/components/SectionTitle';
import Card from '@/components/Card';
import MediaGallery from '@/components/MediaGallery';
import { Palette, Eye, Brush, Sparkles, Camera, Image } from 'lucide-react';

export default function ColorsPage() {
  const t = useTranslations();

  const colorPalettes = [
    {
      name: 'ألوان الصحراء',
      description: 'مستوحاة من جمال الصحراء السعودية وألوانها الدافئة',
      colors: ['#D4A574', '#C4915C', '#8B4513', '#F4E4BC', '#DEB887'],
      category: 'طبيعي',
      inspiration: 'الصحراء السعودية'
    },
    {
      name: 'ألوان الهانبوك',
      description: 'مستوحاة من الألوان التقليدية للزي الكوري الهانبوك',
      colors: ['#FF6B9D', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'],
      category: 'تقليدي',
      inspiration: 'الهانبوك الكوري'
    },
    {
      name: 'ألوان الغروب',
      description: 'ألوان غروب الشمس في كلا البلدين',
      colors: ['#FF7675', '#FD79A8', '#FDCB6E', '#E17055', '#A29BFE'],
      category: 'طبيعي',
      inspiration: 'غروب الشمس'
    },
    {
      name: 'ألوان البحر',
      description: 'مستوحاة من البحر الأحمر والبحر الأصفر',
      colors: ['#0984E3', '#74B9FF', '#00CEC9', '#55EFC4', '#81ECEC'],
      category: 'طبيعي',
      inspiration: 'البحار'
    }
  ];

  const artCategories = [
    {
      title: 'الفن التقليدي السعودي',
      description: 'استكشف الألوان في الفن والحرف التقليدية السعودية',
      image: '/images/art/saudi-traditional.svg',
      category: 'تقليدي',
      href: '/colors/saudi-traditional',
      colorCount: '24 لوحة ألوان'
    },
    {
      title: 'الفن الكوري المعاصر',
      description: 'اكتشف الألوان الزاهية في الفن الكوري الحديث',
      image: '/images/art/korean-contemporary.jpg',
      category: 'معاصر',
      href: '/colors/korean-contemporary',
      colorCount: '18 لوحة ألوان'
    },
    {
      title: 'فن الخط العربي',
      description: 'جمال الألوان في فن الخط العربي والزخرفة',
      image: '/images/art/arabic-calligraphy.jpg',
      category: 'خط',
      href: '/colors/arabic-calligraphy',
      colorCount: '15 لوحة ألوان'
    },
    {
      title: 'الفن الرقمي',
      description: 'ألوان الفن الرقمي والتصميم الجرافيكي',
      image: '/images/art/digital-art.jpg',
      category: 'رقمي',
      href: '/colors/digital-art',
      colorCount: '30 لوحة ألوان'
    }
  ];

  const featuredArtworks = [
    {
      title: 'صحراء الألوان',
      artist: 'فاطمة الزهراني',
      description: 'لوحة تجسد جمال الصحراء السعودية بألوانها الدافئة',
      image: '/images/artworks/desert-colors.jpg',
      dominantColors: ['#D4A574', '#C4915C', '#8B4513'],
      medium: 'زيت على قماش',
      year: '2023',
      likes: 342
    },
    {
      title: 'رقصة الهانبوك',
      artist: 'لي سو يون',
      description: 'تصوير للألوان الزاهية في الرقص التقليدي الكوري',
      image: '/images/artworks/hanbok-dance.jpg',
      dominantColors: ['#FF6B9D', '#4ECDC4', '#45B7D1'],
      medium: 'أكريليك',
      year: '2023',
      likes: 287
    },
    {
      title: 'تلاقي الثقافات',
      artist: 'أحمد كيم',
      description: 'عمل فني يجمع بين الألوان السعودية والكورية',
      image: '/images/artworks/cultural-fusion.jpg',
      dominantColors: ['#FF7675', '#74B9FF', '#FDCB6E'],
      medium: 'مختلط',
      year: '2024',
      likes: 456
    }
  ];

  const colorTheory = [
    {
      title: 'علم نفس الألوان',
      description: 'كيف تؤثر الألوان على مشاعرنا وسلوكنا',
      icon: <Eye className="w-8 h-8" />,
      color: 'text-blue-500'
    },
    {
      title: 'الألوان في الثقافات',
      description: 'معاني الألوان المختلفة في الثقافة السعودية والكورية',
      icon: <Palette className="w-8 h-8" />,
      color: 'text-purple-500'
    },
    {
      title: 'نظرية الألوان',
      description: 'أساسيات نظرية الألوان وكيفية تطبيقها في الفن',
      icon: <Brush className="w-8 h-8" />,
      color: 'text-green-500'
    },
    {
      title: 'الألوان الرقمية',
      description: 'استخدام الألوان في التصميم الرقمي والويب',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'text-yellow-500'
    }
  ];

  const galleryItems = [
    {
      type: 'image',
      src: '/images/gallery/colors1.jpg',
      alt: 'Traditional Saudi Colors',
      title: 'ألوان تقليدية سعودية'
    },
    {
      type: 'image',
      src: '/images/gallery/colors2.jpg',
      alt: 'Korean Color Palette',
      title: 'لوحة ألوان كورية'
    },
    {
      type: 'video',
      src: '/videos/color-mixing.mp4',
      poster: '/images/gallery/colors3.jpg',
      title: 'درس خلط الألوان'
    },
    {
      type: 'image',
      src: '/images/gallery/colors4.jpg',
      alt: 'Sunset Colors',
      title: 'ألوان الغروب'
    },
    {
      type: 'image',
      src: '/images/gallery/colors5.jpg',
      alt: 'Traditional Patterns',
      title: 'الأنماط التقليدية'
    },
    {
      type: 'image',
      src: '/images/gallery/colors6.jpg',
      alt: 'Modern Art Colors',
      title: 'ألوان الفن المعاصر'
    }
  ];

  return (
    <PageLayout>
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageTitle
            title="ألوان SAKO"
            subtitle="الفن والألوان"
            description="استكشف عالم الألوان في الثقافة السعودية والكورية وتأثيرها على الفن والحياة"
            breadcrumbs={[
              { label: 'الرئيسية', href: '/' },
              { label: 'ألوان SAKO', href: '/colors' }
            ]}
          />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-8 text-white relative overflow-hidden">
                {/* Color Icons Animation */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 text-4xl animate-bounce">🎨</div>
                  <div className="absolute top-12 right-8 text-3xl animate-pulse">🌈</div>
                  <div className="absolute bottom-8 left-12 text-5xl animate-bounce delay-300">✨</div>
                  <div className="absolute bottom-4 right-4 text-2xl animate-pulse delay-500">🎭</div>
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
                  <Palette className="w-16 h-16 mb-6 text-orange-300" />
                  <h3 className="text-2xl font-bold mb-4">ألوان SAKO</h3>
                  <p className="text-lg opacity-90 mb-6">حيث تتلاقى الألوان وتتناغم الثقافات</p>
                  <div className="flex space-x-6">
                    <div className="text-center">
                      <Palette className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">استكشف</div>
                    </div>
                    <div className="text-center">
                      <Brush className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">أبدع</div>
                    </div>
                    <div className="text-center">
                      <Eye className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">تأمل</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle
                title="الألوان لغة عالمية"
                description="الألوان تتحدث بلغة عالمية تتجاوز الحدود والثقافات. في ألوان SAKO، نستكشف كيف تعبر الألوان عن الهوية الثقافية وتنقل المشاعر والمعاني عبر الفن والتصميم"
              />
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Palette className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">التراث اللوني</h3>
                    <p className="text-gray-600">ألوان تحكي قصص التراث والثقافة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Brush className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">الفن المعاصر</h3>
                    <p className="text-gray-600">ألوان تعبر عن الحداثة والإبداع</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Eye className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">علم نفس الألوان</h3>
                    <p className="text-gray-600">تأثير الألوان على النفس والسلوك</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Color Palettes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="لوحات الألوان"
            description="مجموعة مختارة من لوحات الألوان المستوحاة من الثقافتين"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {colorPalettes.map((palette, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{palette.name}</h3>
                    <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      {palette.category}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-6">{palette.description}</p>
                  
                  {/* Color Swatches */}
                  <div className="flex space-x-2 mb-4">
                    {palette.colors.map((color, colorIndex) => (
                      <div
                        key={colorIndex}
                        className="flex-1 h-16 rounded-lg shadow-inner relative group cursor-pointer"
                        style={{ backgroundColor: color }}
                      >
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg flex items-center justify-center">
                          <span className="text-white text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                            {color}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">مستوحاة من: {palette.inspiration}</span>
                    <button className="text-orange-600 hover:text-orange-700 font-medium">
                      تحميل اللوحة
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Art Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أقسام الفن"
            description="استكشف الألوان في مختلف أنواع الفن والتصميم"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {artCategories.map((category, index) => (
              <Card
                key={index}
                title={category.title}
                description={category.description}
                image={category.image}
                category={category.category}
                href={category.href}
                variant="small"
                additionalInfo={category.colorCount}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أعمال فنية مميزة"
            description="مجموعة من الأعمال الفنية التي تبرز جمال الألوان"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArtworks.map((artwork, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-square bg-gray-200 relative overflow-hidden">
                  <div className="absolute top-4 right-4 flex space-x-1">
                    {artwork.dominantColors.map((color, colorIndex) => (
                      <div
                        key={colorIndex}
                        className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: color }}
                      ></div>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {artwork.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{artwork.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{artwork.artist}</span>
                    <span>{artwork.year}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{artwork.medium}</span>
                    <div className="flex items-center text-gray-500">
                      <span className="text-red-500 mr-1">❤️</span>
                      <span className="text-sm">{artwork.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Color Theory Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="نظرية الألوان"
            description="تعلم أساسيات الألوان وتطبيقاتها في الفن والتصميم"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {colorTheory.map((theory, index) => (
              <div key={index} className="text-center group">
                <div className={`w-16 h-16 mx-auto mb-4 ${theory.color} bg-gray-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  {theory.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{theory.title}</h3>
                <p className="text-gray-600 text-sm">{theory.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Color Gallery */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="معرض الألوان"
            description="مجموعة من الصور والفيديوهات التي تجسد جمال الألوان"
            className="mb-12"
          />

          <MediaGallery items={galleryItems} />
        </div>
      </section>

      {/* Color Picker Tool */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">أداة اختيار الألوان</h2>
            <p className="text-xl opacity-90">اكتشف الألوان المثالية لمشروعك الفني</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">ميزات الأداة</h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <Palette className="w-6 h-6 mr-4 text-orange-300" />
                  <span>اختيار الألوان من الصور</span>
                </div>
                <div className="flex items-center">
                  <Eye className="w-6 h-6 mr-4 text-orange-300" />
                  <span>معاينة مباشرة للألوان</span>
                </div>
                <div className="flex items-center">
                  <Brush className="w-6 h-6 mr-4 text-orange-300" />
                  <span>إنشاء لوحات ألوان مخصصة</span>
                </div>
                <div className="flex items-center">
                  <Camera className="w-6 h-6 mr-4 text-orange-300" />
                  <span>تحليل الألوان في الصور</span>
                </div>
              </div>
              <button className="px-8 py-4 bg-white text-orange-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                جرب الأداة الآن
              </button>
            </div>
            <div className="aspect-square bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <Image className="w-16 h-16 mx-auto mb-4 text-orange-300" />
                <p className="text-lg">أداة اختيار الألوان التفاعلية</p>
                <p className="text-sm opacity-75 mt-2">قريباً...</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            شارك إبداعك اللوني
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            هل لديك عمل فني يبرز جمال الألوان؟ شاركه مع مجتمع SAKO
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors duration-200">
              ارفع عملك الفني
            </button>
            <button className="px-8 py-4 border-2 border-orange-600 text-orange-600 font-semibold rounded-lg hover:bg-orange-600 hover:text-white transition-all duration-200">
              تصفح المعرض
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}