import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';
import { PageTitle } from '@/components/SectionTitle';
import SectionTitle from '@/components/SectionTitle';
import Card from '@/components/Card';
import MediaGallery from '@/components/MediaGallery';
import { Star, Target, Lightbulb, Rocket, Heart, Users, Trophy, Sparkles } from 'lucide-react';

export default function DreamsPage() {
  const t = useTranslations();

  const dreamCategories = [
    {
      title: 'أحلام التعليم',
      description: 'طموحات وأحلام في مجال التعليم والتطوير الأكاديمي',
      image: '/images/dreams/education.jpg',
      category: 'تعليم',
      href: '/dreams/education',
      dreamCount: '156 حلم',
      icon: '🎓'
    },
    {
      title: 'أحلام الفن',
      description: 'إبداعات وطموحات فنية تجمع بين الثقافتين',
      image: '/images/dreams/art.jpg',
      category: 'فن',
      href: '/dreams/art',
      dreamCount: '89 حلم',
      icon: '🎨'
    },
    {
      title: 'أحلام التكنولوجيا',
      description: 'ابتكارات تقنية تهدف لتحسين الحياة',
      image: '/images/dreams/technology.jpg',
      category: 'تقنية',
      href: '/dreams/technology',
      dreamCount: '124 حلم',
      icon: '💻'
    },
    {
      title: 'أحلام الأعمال',
      description: 'مشاريع ريادية تربط بين السعودية وكوريا',
      image: '/images/dreams/business.jpg',
      category: 'أعمال',
      href: '/dreams/business',
      dreamCount: '78 حلم',
      icon: '💼'
    }
  ];

  const featuredDreams = [
    {
      title: 'جسر الثقافات الرقمي',
      dreamer: 'سارة الأحمد',
      description: 'منصة رقمية تربط الشباب السعودي والكوري لتبادل الثقافات والخبرات',
      image: '/images/dreams/digital-bridge.svg',
      category: 'تقنية',
      progress: 65,
      supporters: 234,
      funding: '75%',
      featured: true,
      tags: ['تقنية', 'ثقافة', 'شباب']
    },
    {
      title: 'مدرسة الفنون المشتركة',
      dreamer: 'محمد كيم',
      description: 'مدرسة تعليمية تجمع بين الفن التقليدي السعودي والكوري',
      image: '/images/dreams/art-school.jpg',
      category: 'تعليم',
      progress: 40,
      supporters: 189,
      funding: '45%',
      featured: true,
      tags: ['فن', 'تعليم', 'تراث']
    },
    {
      title: 'مطعم الاندماج الطهوي',
      dreamer: 'فاطمة لي',
      description: 'سلسلة مطاعم تقدم أطباق تجمع بين النكهات السعودية والكورية',
      image: '/images/dreams/fusion-restaurant.jpg',
      category: 'أعمال',
      progress: 80,
      supporters: 312,
      funding: '90%',
      featured: true,
      tags: ['طعام', 'أعمال', 'ثقافة']
    }
  ];

  const dreamStories = [
    {
      title: 'من حلم إلى حقيقة',
      story: 'كيف تحول حلم أحمد بإنشاء تطبيق تعليمي إلى شركة ناجحة',
      image: '/images/stories/dream-success1.jpg',
      author: 'أحمد الغامدي',
      readTime: '8 دقائق',
      category: 'نجاح'
    },
    {
      title: 'رحلة الألف ميل',
      story: 'قصة سارة في تحقيق حلمها بافتتاح معرض فني مشترك',
      image: '/images/stories/dream-success2.jpg',
      author: 'سارة الزهراني',
      readTime: '12 دقيقة',
      category: 'فن'
    },
    {
      title: 'الحلم الكبير',
      story: 'كيف بدأ مشروع التبادل الثقافي من فكرة بسيطة',
      image: '/images/stories/dream-success3.jpg',
      author: 'خالد كيم',
      readTime: '10 دقائق',
      category: 'ثقافة'
    }
  ];

  const upcomingDreams = [
    {
      title: 'مهرجان SAKO السنوي',
      description: 'مهرجان ثقافي يجمع الفنانين والمبدعين من البلدين',
      progress: 25,
      timeLeft: '45 يوم',
      category: 'ثقافة'
    },
    {
      title: 'برنامج المنح الدراسية',
      description: 'برنامج لتبادل الطلاب بين الجامعات السعودية والكورية',
      progress: 60,
      timeLeft: '20 يوم',
      category: 'تعليم'
    },
    {
      title: 'مسابقة الابتكار التقني',
      description: 'مسابقة للمطورين والمبتكرين في مجال التكنولوجيا',
      progress: 15,
      timeLeft: '60 يوم',
      category: 'تقنية'
    },
    {
      title: 'معرض الحرف التقليدية',
      description: 'معرض يعرض الحرف التقليدية من كلا البلدين',
      progress: 70,
      timeLeft: '10 أيام',
      category: 'تراث'
    }
  ];

  const galleryItems = [
    {
      type: 'image',
      src: '/images/gallery/dreams1.jpg',
      alt: 'Dream Workshop',
      title: 'ورشة تحقيق الأحلام'
    },
    {
      type: 'video',
      src: '/videos/dream-stories.mp4',
      poster: '/images/gallery/dreams2.jpg',
      title: 'قصص الأحلام المحققة'
    },
    {
      type: 'image',
      src: '/images/gallery/dreams3.jpg',
      alt: 'Innovation Lab',
      title: 'مختبر الابتكار'
    },
    {
      type: 'image',
      src: '/images/gallery/dreams4.jpg',
      alt: 'Cultural Exchange',
      title: 'برنامج التبادل الثقافي'
    },
    {
      type: 'image',
      src: '/images/gallery/dreams5.jpg',
      alt: 'Success Stories',
      title: 'قصص النجاح'
    },
    {
      type: 'video',
      src: '/videos/dream-pitch.mp4',
      poster: '/images/gallery/dreams6.jpg',
      title: 'عرض الأحلام'
    }
  ];

  return (
    <PageLayout>
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageTitle
            title="أحلام SAKO"
            subtitle="الأحلام والطموحات"
            description="منصة لمشاركة الأحلام والطموحات وتحويلها إلى مشاريع حقيقية تجمع بين الثقافتين"
            breadcrumbs={[
              { label: 'الرئيسية', href: '/' },
              { label: 'أحلام SAKO', href: '/dreams' }
            ]}
          />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden">
                {/* Dream Icons Animation */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 text-4xl animate-bounce">⭐</div>
                  <div className="absolute top-12 right-8 text-3xl animate-pulse">🚀</div>
                  <div className="absolute bottom-8 left-12 text-5xl animate-bounce delay-300">💫</div>
                  <div className="absolute bottom-4 right-4 text-2xl animate-pulse delay-500">✨</div>
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
                  <Star className="w-16 h-16 mb-6 text-blue-300" />
                  <h3 className="text-2xl font-bold mb-4">أحلام SAKO</h3>
                  <p className="text-lg opacity-90 mb-6">حيث تولد الأحلام وتتحقق الطموحات</p>
                  <div className="flex space-x-6">
                    <div className="text-center">
                      <Lightbulb className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">احلم</div>
                    </div>
                    <div className="text-center">
                      <Target className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">خطط</div>
                    </div>
                    <div className="text-center">
                      <Rocket className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">حقق</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle
                title="الأحلام بداية كل إنجاز"
                description="كل إنجاز عظيم بدأ بحلم. في أحلام SAKO، نؤمن بقوة الأحلام في تغيير العالم. نوفر منصة لمشاركة الأحلام والطموحات، وندعم المبدعين في تحويل أحلامهم إلى مشاريع حقيقية"
              />
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Lightbulb className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">شارك حلمك</h3>
                    <p className="text-gray-600">احك لنا عن حلمك وطموحاتك</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Users className="w-6 h-6 text-indigo-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">اجمع الدعم</h3>
                    <p className="text-gray-600">احصل على الدعم من المجتمع</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Rocket className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">حقق حلمك</h3>
                    <p className="text-gray-600">اعمل على تحويل حلمك إلى حقيقة</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dream Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أقسام الأحلام"
            description="استكشف مختلف أنواع الأحلام والطموحات"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dreamCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute top-4 right-4 text-3xl">{category.icon}</div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm opacity-75">{category.category}</div>
                    <div className="text-lg font-bold">{category.title}</div>
                    <div className="text-xs opacity-75 mt-1">{category.dreamCount}</div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <button className="text-blue-600 hover:text-blue-700 font-medium group-hover:translate-x-1 transition-transform">
                    استكشف الأحلام ←
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dreams */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أحلام مميزة"
            description="أحلام ملهمة تحتاج لدعمكم لتصبح حقيقة"
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredDreams.map((dream, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Star className="w-3 h-3 mr-1" />
                    مميز
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    {dream.funding} ممول
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-blue-600 font-medium">{dream.category}</span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Users className="w-4 h-4 mr-1" />
                      {dream.supporters}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {dream.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{dream.description}</p>
                  
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>التقدم</span>
                      <span>{dream.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${dream.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {dream.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{dream.dreamer}</span>
                    <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                      ادعم الحلم
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dream Success Stories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="قصص نجاح الأحلام"
            description="أحلام تحققت وأصبحت مشاريع ناجحة"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dreamStories.map((story, index) => (
              <article key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Trophy className="w-3 h-3 mr-1" />
                    محقق
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    {story.readTime}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-green-600 font-medium">{story.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{story.story}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{story.author}</span>
                    <button className="text-green-600 hover:text-green-700 font-medium">
                      اقرأ القصة ←
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Dreams */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أحلام قادمة"
            description="مشاريع وأحلام في طور التحضير تحتاج لدعمكم"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingDreams.map((dream, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{dream.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{dream.description}</p>
                    <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                      {dream.category}
                    </span>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-sm text-gray-500 mb-1">متبقي</div>
                    <div className="text-lg font-bold text-blue-600">{dream.timeLeft}</div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>التقدم</span>
                    <span>{dream.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${dream.progress}%` }}
                    ></div>
                  </div>
                </div>

                <button className="w-full px-4 py-2 border border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200">
                  تابع التحديثات
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dreams Gallery */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="معرض الأحلام"
            description="صور وفيديوهات من رحلة تحقيق الأحلام"
            className="mb-12"
          />

          <MediaGallery items={galleryItems} />
        </div>
      </section>

      {/* Dream Incubator */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">حاضنة الأحلام</h2>
            <p className="text-xl opacity-90">برنامج شامل لدعم الحالمين في تحقيق أحلامهم</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">ما نقدمه لك</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">الإرشاد والتوجيه</h4>
                    <p className="text-sm opacity-90">خبراء يساعدونك في تطوير فكرتك</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">التمويل والدعم</h4>
                    <p className="text-sm opacity-90">فرص تمويل ودعم مالي للمشاريع الواعدة</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">الشبكة والتواصل</h4>
                    <p className="text-sm opacity-90">شبكة من المبدعين والداعمين</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">التدريب والتطوير</h4>
                    <p className="text-sm opacity-90">ورش تدريبية ودورات تطويرية</p>
                  </div>
                </div>
              </div>
              <button className="mt-8 px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                انضم للحاضنة
              </button>
            </div>
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-6">إحصائيات الحاضنة</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-bold mb-2">156</div>
                    <div className="text-sm opacity-75">حلم محقق</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">89</div>
                    <div className="text-sm opacity-75">مشروع نشط</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">2.5M</div>
                    <div className="text-sm opacity-75">ريال تمويل</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">340</div>
                    <div className="text-sm opacity-75">حالم نشط</div>
                  </div>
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
            شارك حلمك مع العالم
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            كل حلم عظيم يبدأ بخطوة. شاركنا حلمك واحصل على الدعم اللازم لتحقيقه
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center">
              <Sparkles className="w-5 h-5 mr-2" />
              شارك حلمك
            </button>
            <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200">
              تصفح الأحلام
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}