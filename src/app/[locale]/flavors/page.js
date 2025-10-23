import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';
import { PageTitle } from '@/components/SectionTitle';
import SectionTitle from '@/components/SectionTitle';
import Card from '@/components/Card';
import MediaGallery from '@/components/MediaGallery';
import { Coffee, ChefHat, Utensils, Heart } from 'lucide-react';

export default function FlavorsPage() {
  const t = useTranslations();

  const cuisineCategories = [
    {
      title: 'المأكولات السعودية التقليدية',
      description: 'اكتشف نكهات المطبخ السعودي الأصيل وتقاليده العريقة',
      image: '/images/saudi-cuisine.svg',
      category: 'تقليدي',
      href: '/flavors/saudi-traditional'
    },
    {
      title: 'المطبخ الكوري المعاصر',
      description: 'تذوق أطباق المطبخ الكوري الشهية والمتنوعة',
      image: '/images/korean-cuisine.svg',
      category: 'كوري',
      href: '/flavors/korean-modern'
    },
    {
      title: 'الاندماج الطهوي',
      description: 'تجارب طهوية فريدة تجمع بين النكهات السعودية والكورية',
      image: '/images/fusion-cuisine.svg',
      category: 'اندماج',
      href: '/flavors/fusion'
    }
  ];

  const featuredDishes = [
    {
      name: 'الكبسة الكورية',
      description: 'طبق الكبسة التقليدي بلمسة كورية عصرية',
      image: '/images/dishes/korean-kabsa.svg',
      difficulty: 'متوسط',
      time: '45 دقيقة',
      rating: 4.8
    },
    {
      name: 'البيبيمباب العربي',
      description: 'البيبيمباب الكوري مع التوابل العربية',
      image: '/images/dishes/arabic-bibimbap.svg',
      difficulty: 'سهل',
      time: '30 دقيقة',
      rating: 4.9
    },
    {
      name: 'المعمول الكوري',
      description: 'حلوى المعمول التقليدية بحشوة كورية مبتكرة',
      image: '/images/dishes/korean-maamoul.svg',
      difficulty: 'صعب',
      time: '90 دقيقة',
      rating: 4.7
    }
  ];

  const galleryItems = [
    {
      type: 'image',
      src: '/images/gallery/food1.jpg',
      alt: 'Traditional Saudi Dishes',
      title: 'أطباق سعودية تقليدية'
    },
    {
      type: 'image',
      src: '/images/gallery/food2.jpg',
      alt: 'Korean Street Food',
      title: 'طعام الشارع الكوري'
    },
    {
      type: 'video',
      src: '/videos/cooking-tutorial.mp4',
      poster: '/images/gallery/food3.jpg',
      title: 'درس طبخ: الاندماج الطهوي'
    },
    {
      type: 'image',
      src: '/images/gallery/food4.jpg',
      alt: 'Fusion Desserts',
      title: 'حلويات الاندماج'
    },
    {
      type: 'image',
      src: '/images/gallery/food5.jpg',
      alt: 'Spice Market',
      title: 'سوق التوابل'
    },
    {
      type: 'image',
      src: '/images/gallery/food6.jpg',
      alt: 'Tea Ceremony',
      title: 'حفل الشاي التقليدي'
    }
  ];

  const chefs = [
    {
      name: 'الشيف محمد الأحمد',
      specialty: 'المطبخ السعودي',
      description: 'خبير في المأكولات السعودية التقليدية',
      image: '/images/chefs/mohammed-ahmed.jpg',
      experience: '15 سنة'
    },
    {
      name: 'Chef Kim Min-jun',
      specialty: 'Korean Cuisine',
      description: 'متخصص في المطبخ الكوري المعاصر',
      image: '/images/chefs/kim-minjun.jpg',
      experience: '12 سنة'
    },
    {
      name: 'الشيف سارة الزهراني',
      specialty: 'الاندماج الطهوي',
      description: 'رائدة في دمج النكهات العربية والآسيوية',
      image: '/images/chefs/sara-alzahrani.jpg',
      experience: '10 سنوات'
    }
  ];

  return (
    <PageLayout>
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageTitle
            title="نكهات SAKO"
            subtitle="الطعام والثقافة"
            description="رحلة طهوية تجمع بين النكهات السعودية والكورية في تجربة طعام فريدة"
            breadcrumbs={[
              { label: 'الرئيسية', href: '/' },
              { label: 'نكهات SAKO', href: '/flavors' }
            ]}
          />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-green-600 to-yellow-600 rounded-2xl p-8 text-white relative overflow-hidden">
                {/* Food Icons Animation */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 text-4xl animate-bounce">🍽️</div>
                  <div className="absolute top-12 right-8 text-3xl animate-pulse">🥘</div>
                  <div className="absolute bottom-8 left-12 text-5xl animate-bounce delay-300">🍜</div>
                  <div className="absolute bottom-4 right-4 text-2xl animate-pulse delay-500">🧄</div>
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
                  <ChefHat className="w-16 h-16 mb-6 text-yellow-300" />
                  <h3 className="text-2xl font-bold mb-4">نكهات SAKO</h3>
                  <p className="text-lg opacity-90 mb-6">حيث تتلاقى النكهات وتتناغم الثقافات</p>
                  <div className="flex space-x-6">
                    <div className="text-center">
                      <Coffee className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">تذوق</div>
                    </div>
                    <div className="text-center">
                      <Utensils className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">تعلم</div>
                    </div>
                    <div className="text-center">
                      <Heart className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">شارك</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle
                title="الطعام لغة عالمية"
                description="الطعام أكثر من مجرد غذاء، إنه تعبير عن الثقافة والتاريخ والهوية. في نكهات SAKO، نستكشف التراث الطهوي الغني للمملكة العربية السعودية والإبداع الطهوي المعاصر لكوريا الجنوبية"
              />
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <ChefHat className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">التراث الطهوي</h3>
                    <p className="text-gray-600">نحتفي بالوصفات التقليدية وقصصها العريقة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Utensils className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">الإبداع الطهوي</h3>
                    <p className="text-gray-600">نستكشف التقنيات الحديثة والنكهات المبتكرة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Coffee className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">التبادل الثقافي</h3>
                    <p className="text-gray-600">نشجع تبادل الوصفات والتقاليد الطهوية</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cuisine Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أنواع المأكولات"
            description="استكشف مختلف أنواع المأكولات من التقليدي إلى المعاصر"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cuisineCategories.map((category, index) => (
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

      {/* Featured Dishes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أطباق مميزة"
            description="تعرف على أشهر الأطباق التي تجمع بين النكهات السعودية والكورية"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-video bg-gray-200 relative">
                  <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 text-sm font-medium">
                    ⭐ {dish.rating}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{dish.name}</h3>
                  <p className="text-gray-600 mb-4">{dish.description}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                    <span>الصعوبة: {dish.difficulty}</span>
                    <span>الوقت: {dish.time}</span>
                  </div>
                  <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
                    عرض الوصفة
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Chefs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="طهاة مميزون"
            description="تعرف على الطهاة الذين يقودون رحلة الاندماج الطهوي"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {chefs.map((chef, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-square bg-gray-200 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm opacity-75">{chef.specialty}</div>
                    <div className="text-lg font-bold">{chef.name}</div>
                    <div className="text-xs opacity-75 mt-1">خبرة {chef.experience}</div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{chef.description}</p>
                  <button className="text-green-600 hover:text-green-700 font-medium">
                    عرض الوصفات ←
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Food Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="معرض الطعام"
            description="مجموعة من الصور والفيديوهات التي تجسد جمال الطعام وثقافته"
            className="mb-12"
          />

          <MediaGallery items={galleryItems} />
        </div>
      </section>

      {/* Recipe of the Week */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-yellow-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">وصفة الأسبوع</h2>
            <p className="text-xl opacity-90">تعلم طبخ الكبسة الكورية خطوة بخطوة</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">الكبسة الكورية</h3>
              <p className="text-lg opacity-90 mb-6">
                طبق يجمع بين نكهة الكبسة السعودية التقليدية والتوابل الكورية المميزة
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-yellow-300 rounded-full mr-3"></span>
                  <span>وقت التحضير: 30 دقيقة</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-yellow-300 rounded-full mr-3"></span>
                  <span>وقت الطبخ: 45 دقيقة</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-yellow-300 rounded-full mr-3"></span>
                  <span>يكفي: 6 أشخاص</span>
                </div>
              </div>
              <button className="px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                عرض الوصفة كاملة
              </button>
            </div>
            <div className="aspect-video bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-white bg-opacity-30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">▶️</span>
                </div>
                <p className="text-lg">شاهد فيديو الطبخ</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            شارك في رحلة النكهات
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            هل لديك وصفة مميزة أو تجربة طهوية فريدة؟ شاركها معنا
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200">
              شارك وصفتك
            </button>
            <button className="px-8 py-4 border-2 border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition-all duration-200">
              تصفح الوصفات
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}