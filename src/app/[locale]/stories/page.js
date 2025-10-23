import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';
import { PageTitle } from '@/components/SectionTitle';
import SectionTitle from '@/components/SectionTitle';
import Card from '@/components/Card';
import MediaGallery from '@/components/MediaGallery';
import { BookOpen, Users, Heart, Star, Calendar, MapPin } from 'lucide-react';

export default function StoriesPage() {
  const t = useTranslations();

  const storyCategories = [
    {
      title: 'قصص الأجداد',
      description: 'حكايات من التراث السعودي والكوري تنقل عبر الأجيال',
      image: '/images/stories/grandparents.svg',
      category: 'تراث',
      href: '/stories/heritage',
      count: '24 قصة'
    },
    {
      title: 'رحلات الاكتشاف',
      description: 'قصص المسافرين والمستكشفين بين البلدين',
      image: '/images/stories/travel.svg',
      category: 'سفر',
      href: '/stories/travel',
      count: '18 قصة'
    },
    {
      title: 'قصص الحب',
      description: 'حكايات رومانسية تجمع بين القلوب عبر الثقافات',
      image: '/images/stories/love.svg',
      category: 'رومانسي',
      href: '/stories/romance',
      count: '15 قصة'
    },
    {
      title: 'قصص النجاح',
      description: 'ملهمة عن أشخاص حققوا أحلامهم رغم التحديات',
      image: '/images/stories/success.jpg',
      category: 'إلهام',
      href: '/stories/inspiration',
      count: '21 قصة'
    }
  ];

  const featuredStories = [
    {
      title: 'جدتي وحكايات الصحراء',
      author: 'فاطمة الزهراني',
      excerpt: 'في ليالي الصحراء الهادئة، كانت جدتي تحكي لنا قصصاً عن الماضي العريق...',
      image: '/images/stories/desert-tales.jpg',
      readTime: '8 دقائق',
      category: 'تراث',
      date: '2024-01-15',
      likes: 342,
      featured: true
    },
    {
      title: 'رحلتي إلى سيول',
      author: 'أحمد المالكي',
      excerpt: 'عندما وطأت قدماي أرض كوريا لأول مرة، لم أتوقع أن تغير هذه الرحلة حياتي...',
      image: '/images/stories/seoul-journey.jpg',
      readTime: '12 دقيقة',
      category: 'سفر',
      date: '2024-01-10',
      likes: 287,
      featured: true
    },
    {
      title: 'حب عبر المحيطات',
      author: 'سارة كيم',
      excerpt: 'قصة حب حقيقية بدأت برسالة إلكترونية وانتهت بزواج يجمع بين ثقافتين...',
      image: '/images/stories/cross-ocean-love.jpg',
      readTime: '15 دقيقة',
      category: 'رومانسي',
      date: '2024-01-05',
      likes: 456,
      featured: true
    }
  ];

  const recentStories = [
    {
      title: 'طفولتي في الرياض',
      author: 'محمد العتيبي',
      excerpt: 'ذكريات جميلة من طفولة قضيتها في أحياء الرياض القديمة...',
      image: '/images/stories/riyadh-childhood.jpg',
      readTime: '6 دقائق',
      category: 'ذكريات',
      date: '2024-01-20',
      likes: 123
    },
    {
      title: 'تعلم اللغة الكورية',
      author: 'نورا الشمري',
      excerpt: 'رحلتي في تعلم اللغة الكورية وكيف فتحت لي آفاقاً جديدة...',
      image: '/images/stories/korean-learning.jpg',
      readTime: '10 دقائق',
      category: 'تعليم',
      date: '2024-01-18',
      likes: 89
    },
    {
      title: 'مهرجان الربيع في بوسان',
      author: 'لي مين هو',
      excerpt: 'تجربة رائعة في مهرجان الربيع الكوري مع أصدقاء سعوديين...',
      image: '/images/stories/busan-festival.jpg',
      readTime: '7 دقائق',
      category: 'مهرجانات',
      date: '2024-01-16',
      likes: 156
    },
    {
      title: 'وصفة جدتي السرية',
      author: 'هند الدوسري',
      excerpt: 'اكتشفت وصفة جدتي السرية للمعمول وقررت مشاركتها معكم...',
      image: '/images/stories/secret-recipe.jpg',
      readTime: '5 دقائق',
      category: 'طبخ',
      date: '2024-01-14',
      likes: 234
    },
    {
      title: 'صداقة عبر الإنترنت',
      author: 'خالد الغامدي',
      excerpt: 'كيف تحولت صداقة افتراضية إلى صداقة حقيقية عبر القارات...',
      image: '/images/stories/online-friendship.jpg',
      readTime: '9 دقائق',
      category: 'صداقة',
      date: '2024-01-12',
      likes: 178
    },
    {
      title: 'أول يوم في الجامعة',
      author: 'ريم الحربي',
      excerpt: 'ذكريات أول يوم لي في الجامعة الكورية وكيف استقبلني الطلاب...',
      image: '/images/stories/first-university-day.jpg',
      readTime: '8 دقائق',
      category: 'تعليم',
      date: '2024-01-08',
      likes: 145
    }
  ];

  const galleryItems = [
    {
      type: 'image',
      src: '/images/gallery/storytelling1.jpg',
      alt: 'Traditional Storytelling',
      title: 'حلقة الحكايات التقليدية'
    },
    {
      type: 'video',
      src: '/videos/story-session.mp4',
      poster: '/images/gallery/storytelling2.jpg',
      title: 'جلسة حكايات مباشرة'
    },
    {
      type: 'image',
      src: '/images/gallery/storytelling3.jpg',
      alt: 'Story Writing Workshop',
      title: 'ورشة كتابة القصص'
    },
    {
      type: 'image',
      src: '/images/gallery/storytelling4.jpg',
      alt: 'Cultural Exchange Stories',
      title: 'قصص التبادل الثقافي'
    },
    {
      type: 'audio',
      src: '/audio/bedtime-story.mp3',
      title: 'حكاية ما قبل النوم'
    },
    {
      type: 'image',
      src: '/images/gallery/storytelling5.jpg',
      alt: 'Story Competition',
      title: 'مسابقة أفضل قصة'
    }
  ];

  return (
    <PageLayout>
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageTitle
            title="حكايات SAKO"
            subtitle="قصص وحكايات"
            description="مجموعة من القصص والحكايات التي تجسد التراث والثقافة والتجارب الإنسانية"
            breadcrumbs={[
              { label: 'الرئيسية', href: '/' },
              { label: 'حكايات SAKO', href: '/stories' }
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
                {/* Story Icons Animation */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 text-4xl animate-bounce">📚</div>
                  <div className="absolute top-12 right-8 text-3xl animate-pulse">✨</div>
                  <div className="absolute bottom-8 left-12 text-5xl animate-bounce delay-300">🌟</div>
                  <div className="absolute bottom-4 right-4 text-2xl animate-pulse delay-500">💫</div>
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
                  <BookOpen className="w-16 h-16 mb-6 text-pink-300" />
                  <h3 className="text-2xl font-bold mb-4">حكايات SAKO</h3>
                  <p className="text-lg opacity-90 mb-6">حيث تتلاقى القصص وتتناغم الذكريات</p>
                  <div className="flex space-x-6">
                    <div className="text-center">
                      <BookOpen className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">اقرأ</div>
                    </div>
                    <div className="text-center">
                      <Users className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">شارك</div>
                    </div>
                    <div className="text-center">
                      <Heart className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">أحب</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle
                title="قصص تحكي التاريخ"
                description="القصص هي ذاكرة الشعوب وخزانة تجاربها. في حكايات SAKO، نجمع القصص التي تحكي عن التراث السعودي والكوري، وعن التجارب الإنسانية التي تجمع بين الثقافات"
              />
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">قصص التراث</h3>
                    <p className="text-gray-600">حكايات من الماضي تنقل الحكمة والتجارب</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Users className="w-6 h-6 text-pink-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">تجارب شخصية</h3>
                    <p className="text-gray-600">قصص حقيقية من أشخاص عاشوا تجارب مميزة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Heart className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">قصص ملهمة</h3>
                    <p className="text-gray-600">حكايات تحفز وتلهم القراء لتحقيق أحلامهم</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أقسام القصص"
            description="استكشف مختلف أنواع القصص والحكايات"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {storyCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm opacity-75">{category.category}</div>
                    <div className="text-lg font-bold">{category.title}</div>
                    <div className="text-xs opacity-75 mt-1">{category.count}</div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <button className="text-purple-600 hover:text-purple-700 font-medium group-hover:translate-x-1 transition-transform">
                    استكشف القصص ←
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="قصص مميزة"
            description="أفضل القصص المختارة من مجتمع SAKO"
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredStories.map((story, index) => (
              <article key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Star className="w-3 h-3 mr-1" />
                    مميزة
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    {story.readTime}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-purple-600 font-medium">{story.category}</span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(story.date).toLocaleDateString('ar-SA')}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{story.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gray-300 rounded-full mr-3"></div>
                      <span className="text-sm text-gray-700">{story.author}</span>
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Heart className="w-4 h-4 mr-1" />
                      {story.likes}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Stories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أحدث القصص"
            description="آخر القصص المضافة من مجتمع SAKO"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentStories.map((story, index) => (
              <article key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute bottom-3 left-3 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                    {story.readTime}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-purple-600 font-medium bg-purple-100 px-2 py-1 rounded">
                      {story.category}
                    </span>
                    <div className="flex items-center text-gray-400 text-xs">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(story.date).toLocaleDateString('ar-SA')}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{story.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">{story.author}</span>
                    <div className="flex items-center text-gray-500 text-xs">
                      <Heart className="w-3 h-3 mr-1" />
                      {story.likes}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors">
              عرض المزيد من القصص
            </button>
          </div>
        </div>
      </section>

      {/* Story Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="معرض الحكايات"
            description="مجموعة من الصور والفيديوهات والتسجيلات الصوتية للقصص"
            className="mb-12"
          />

          <MediaGallery items={galleryItems} />
        </div>
      </section>

      {/* Story Writing Contest */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">مسابقة أفضل قصة</h2>
            <p className="text-xl opacity-90">شارك في مسابقتنا الشهرية واربح جوائز قيمة</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">كيف تشارك؟</h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">اكتب قصتك</h4>
                    <p className="text-sm opacity-90">اكتب قصة أصلية لا تزيد عن 1000 كلمة</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">أرسل مشاركتك</h4>
                    <p className="text-sm opacity-90">استخدم نموذج المشاركة في الموقع</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">انتظر النتائج</h4>
                    <p className="text-sm opacity-90">سيتم الإعلان عن الفائزين نهاية كل شهر</p>
                  </div>
                </div>
              </div>
              <button className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                شارك الآن
              </button>
            </div>
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">الجوائز</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>🥇 المركز الأول</span>
                    <span className="font-bold">5000 ريال</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>🥈 المركز الثاني</span>
                    <span className="font-bold">3000 ريال</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>🥉 المركز الثالث</span>
                    <span className="font-bold">1000 ريال</span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-white border-opacity-30">
                  <p className="text-sm opacity-90">
                    آخر موعد للمشاركة: 31 يناير 2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            شارك قصتك مع العالم
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            كل شخص لديه قصة تستحق أن تُحكى. شاركنا قصتك وكن جزءاً من مجتمع SAKO
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors duration-200">
              اكتب قصتك
            </button>
            <button className="px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-200">
              تصفح القصص
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}