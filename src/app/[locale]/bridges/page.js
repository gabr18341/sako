import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';
import { PageTitle } from '@/components/SectionTitle';
import SectionTitle from '@/components/SectionTitle';
import Card from '@/components/Card';
import MediaGallery from '@/components/MediaGallery';
import { Bridge, Users, Globe, Heart, Handshake, ArrowRight, MapPin, Calendar, Star, Award } from 'lucide-react';

export default function BridgesPage() {
  const t = useTranslations();

  const bridgeTypes = [
    {
      title: 'الجسور الثقافية',
      description: 'برامج تبادل ثقافي وفعاليات تجمع بين الشعبين',
      image: '/images/bridges/cultural.jpg',
      category: 'ثقافة',
      href: '/bridges/cultural',
      projectCount: '24 مشروع',
      icon: '🎭'
    },
    {
      title: 'الجسور التعليمية',
      description: 'برامج تبادل طلابي ومنح دراسية مشتركة',
      image: '/images/bridges/educational.jpg',
      category: 'تعليم',
      href: '/bridges/educational',
      projectCount: '18 برنامج',
      icon: '🎓'
    },
    {
      title: 'الجسور التجارية',
      description: 'شراكات تجارية ومشاريع استثمارية مشتركة',
      image: '/images/bridges/business.jpg',
      category: 'أعمال',
      href: '/bridges/business',
      projectCount: '31 شراكة',
      icon: '💼'
    },
    {
      title: 'الجسور التقنية',
      description: 'تعاون في مجال التكنولوجيا والابتكار',
      image: '/images/bridges/technology.jpg',
      category: 'تقنية',
      href: '/bridges/technology',
      projectCount: '15 مبادرة',
      icon: '💻'
    }
  ];

  const activeBridges = [
    {
      title: 'برنامج التبادل الثقافي الشبابي',
      description: 'برنامج سنوي يتيح للشباب من البلدين تبادل الخبرات والثقافات',
      image: '/images/bridges/youth-exchange.jpg',
      participants: 150,
      duration: '6 أشهر',
      status: 'نشط',
      category: 'ثقافة',
      startDate: '2024-01-15',
      endDate: '2024-07-15',
      locations: ['الرياض', 'سيول', 'جدة', 'بوسان'],
      featured: true,
      tags: ['شباب', 'ثقافة', 'تبادل']
    },
    {
      title: 'مبادرة الجامعات الشريكة',
      description: 'شراكة أكاديمية بين الجامعات السعودية والكورية لتبادل الطلاب والأساتذة',
      image: '/images/bridges/university-partnership.jpg',
      participants: 89,
      duration: '12 شهر',
      status: 'نشط',
      category: 'تعليم',
      startDate: '2023-09-01',
      endDate: '2024-08-31',
      locations: ['الرياض', 'سيول', 'الدمام', 'دايجو'],
      featured: true,
      tags: ['جامعات', 'تعليم', 'بحث']
    },
    {
      title: 'منتدى الأعمال المشترك',
      description: 'منصة لربط رجال الأعمال والمستثمرين من البلدين',
      image: '/images/bridges/business-forum.jpg',
      participants: 200,
      duration: '3 أيام',
      status: 'قادم',
      category: 'أعمال',
      startDate: '2024-03-20',
      endDate: '2024-03-22',
      locations: ['الرياض', 'سيول'],
      featured: true,
      tags: ['أعمال', 'استثمار', 'شراكة']
    }
  ];

  const successStories = [
    {
      title: 'قصة نجاح سارة وجي يون',
      story: 'كيف تحولت صداقة بدأت في برنامج التبادل إلى مشروع تجاري ناجح',
      image: '/images/stories/sarah-jiyun.jpg',
      participants: ['سارة الأحمد', 'جي يون كيم'],
      category: 'نجاح شخصي',
      impact: 'إنشاء شركة للتجارة الإلكترونية',
      year: '2023'
    },
    {
      title: 'مشروع الطاقة المتجددة',
      story: 'تعاون بين شركات سعودية وكورية في مجال الطاقة الشمسية',
      image: '/images/stories/renewable-energy.jpg',
      participants: ['شركة أرامكو', 'هيونداي للطاقة'],
      category: 'تعاون تجاري',
      impact: 'محطة طاقة شمسية بقدرة 500 ميجاوات',
      year: '2023'
    },
    {
      title: 'برنامج تعلم اللغات',
      story: 'مبادرة تعليمية لتعلم اللغة العربية والكورية عبر الإنترنت',
      image: '/images/stories/language-program.jpg',
      participants: ['جامعة الملك سعود', 'جامعة سيول الوطنية'],
      category: 'تعليم',
      impact: '10,000 طالب مسجل',
      year: '2023'
    },
    {
      title: 'مهرجان الطعام المشترك',
      story: 'مهرجان سنوي يجمع الطهاة من البلدين لتقديم أطباق مبتكرة',
      image: '/images/stories/food-festival.jpg',
      participants: ['طهاة سعوديون', 'طهاة كوريون'],
      category: 'ثقافة',
      impact: '50,000 زائر في المهرجان',
      year: '2023'
    }
  ];

  const upcomingEvents = [
    {
      title: 'مؤتمر الابتكار المشترك',
      date: '2024-04-15',
      time: '09:00 - 17:00',
      location: 'مركز الملك عبدالعزيز الثقافي',
      city: 'الظهران',
      description: 'مؤتمر يجمع المبتكرين والمطورين من البلدين',
      attendees: 300,
      category: 'تقنية',
      status: 'التسجيل مفتوح'
    },
    {
      title: 'معرض الفنون التشكيلية',
      date: '2024-05-01',
      time: '18:00 - 22:00',
      location: 'مركز الملك فهد الثقافي',
      city: 'الرياض',
      description: 'معرض يعرض أعمال فنانين من السعودية وكوريا',
      attendees: 500,
      category: 'فن',
      status: 'قريباً'
    },
    {
      title: 'ورشة ريادة الأعمال',
      date: '2024-05-20',
      time: '10:00 - 16:00',
      location: 'مركز الأعمال الدولي',
      city: 'جدة',
      description: 'ورشة تدريبية لرواد الأعمال الشباب',
      attendees: 100,
      category: 'أعمال',
      status: 'التسجيل مفتوح'
    },
    {
      title: 'مهرجان الموسيقى التراثية',
      date: '2024-06-10',
      time: '20:00 - 23:00',
      location: 'مسرح الملك فهد',
      city: 'الدمام',
      description: 'أمسية موسيقية تجمع الموسيقى التراثية من البلدين',
      attendees: 800,
      category: 'موسيقى',
      status: 'قريباً'
    }
  ];

  const partnerships = [
    {
      name: 'وزارة الثقافة السعودية',
      logo: '/images/partners/saudi-culture.png',
      type: 'حكومي',
      projects: 12
    },
    {
      name: 'وزارة الثقافة الكورية',
      logo: '/images/partners/korean-culture.png',
      type: 'حكومي',
      projects: 12
    },
    {
      name: 'جامعة الملك سعود',
      logo: '/images/partners/ksu.png',
      type: 'تعليمي',
      projects: 8
    },
    {
      name: 'جامعة سيول الوطنية',
      logo: '/images/partners/snu.png',
      type: 'تعليمي',
      projects: 8
    },
    {
      name: 'أرامكو السعودية',
      logo: '/images/partners/aramco.png',
      type: 'تجاري',
      projects: 5
    },
    {
      name: 'سامسونج',
      logo: '/images/partners/samsung.png',
      type: 'تجاري',
      projects: 6
    },
    {
      name: 'مؤسسة محمد بن راشد',
      logo: '/images/partners/mbr.png',
      type: 'مؤسسة',
      projects: 4
    },
    {
      name: 'مؤسسة كوريا',
      logo: '/images/partners/korea-foundation.png',
      type: 'مؤسسة',
      projects: 7
    }
  ];

  const galleryItems = [
    {
      type: 'image',
      src: '/images/gallery/bridges1.jpg',
      alt: 'Cultural Exchange Event',
      title: 'فعالية التبادل الثقافي'
    },
    {
      type: 'video',
      src: '/videos/bridge-ceremony.mp4',
      poster: '/images/gallery/bridges2.jpg',
      title: 'حفل افتتاح الجسر الثقافي'
    },
    {
      type: 'image',
      src: '/images/gallery/bridges3.jpg',
      alt: 'Business Partnership',
      title: 'توقيع شراكة تجارية'
    },
    {
      type: 'image',
      src: '/images/gallery/bridges4.jpg',
      alt: 'Student Exchange',
      title: 'برنامج تبادل الطلاب'
    },
    {
      type: 'video',
      src: '/videos/success-stories.mp4',
      poster: '/images/gallery/bridges5.jpg',
      title: 'قصص نجاح الجسور'
    },
    {
      type: 'image',
      src: '/images/gallery/bridges6.jpg',
      alt: 'Technology Collaboration',
      title: 'تعاون تقني'
    }
  ];

  return (
    <PageLayout>
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageTitle
            title="جسور SAKO"
            subtitle="الجسور والشراكات"
            description="منصة تربط بين الثقافتين السعودية والكورية من خلال المشاريع والشراكات والمبادرات المشتركة"
            breadcrumbs={[
              { label: 'الرئيسية', href: '/' },
              { label: 'جسور SAKO', href: '/bridges' }
            ]}
          />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-green-600 to-teal-600 rounded-2xl p-8 text-white relative overflow-hidden">
                {/* Bridge Animation */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-1/2 left-0 right-0 h-2 bg-white rounded transform -translate-y-1/2"></div>
                  <div className="absolute top-1/2 left-1/4 w-2 h-16 bg-white rounded transform -translate-y-1/2 -translate-x-1/2"></div>
                  <div className="absolute top-1/2 right-1/4 w-2 h-16 bg-white rounded transform -translate-y-1/2 translate-x-1/2"></div>
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
                  <Bridge className="w-16 h-16 mb-6 text-green-300" />
                  <h3 className="text-2xl font-bold mb-4">جسور SAKO</h3>
                  <p className="text-lg opacity-90 mb-6">نبني الجسور ونقوي الروابط</p>
                  <div className="flex space-x-6">
                    <div className="text-center">
                      <Users className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">تواصل</div>
                    </div>
                    <div className="text-center">
                      <Handshake className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">تعاون</div>
                    </div>
                    <div className="text-center">
                      <Heart className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">تفاهم</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle
                title="بناء الجسور بين الثقافات"
                description="نؤمن بقوة التعاون والشراكة في بناء مستقبل أفضل. جسور SAKO تربط بين الشعبين السعودي والكوري من خلال مشاريع ومبادرات متنوعة تعزز التفاهم المتبادل والتعاون المثمر"
              />
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Globe className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">تبادل ثقافي</h3>
                    <p className="text-gray-600">برامج تبادل تعزز التفاهم الثقافي</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Handshake className="w-6 h-6 text-teal-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">شراكات استراتيجية</h3>
                    <p className="text-gray-600">تعاون مؤسسي في مختلف المجالات</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Users className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">مجتمع متصل</h3>
                    <p className="text-gray-600">شبكة من العلاقات والصداقات</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bridge Types */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أنواع الجسور"
            description="استكشف مختلف أنواع الجسور والشراكات التي نبنيها"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bridgeTypes.map((bridge, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute top-4 right-4 text-3xl">{bridge.icon}</div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm opacity-75">{bridge.category}</div>
                    <div className="text-lg font-bold">{bridge.title}</div>
                    <div className="text-xs opacity-75 mt-1">{bridge.projectCount}</div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{bridge.description}</p>
                  <button className="text-green-600 hover:text-green-700 font-medium group-hover:translate-x-1 transition-transform">
                    استكشف الجسور ←
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Bridges */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="الجسور النشطة"
            description="المشاريع والبرامج الجارية حالياً"
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {activeBridges.map((bridge, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse"></div>
                    {bridge.status}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    {bridge.duration}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-green-600 font-medium">{bridge.category}</span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Users className="w-4 h-4 mr-1" />
                      {bridge.participants}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                    {bridge.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{bridge.description}</p>
                  
                  {/* Locations */}
                  <div className="mb-4">
                    <div className="text-sm text-gray-600 mb-2 flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      المواقع
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {bridge.locations.map((location, locIndex) => (
                        <span key={locIndex} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {location}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {bridge.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600 flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(bridge.startDate).toLocaleDateString('ar-SA')}
                    </div>
                    <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors">
                      تفاصيل أكثر
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="قصص نجاح الجسور"
            description="قصص ملهمة من المشاريع والشراكات الناجحة"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <article key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Award className="w-3 h-3 mr-1" />
                    نجاح
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    {story.year}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-yellow-600 font-medium">{story.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{story.story}</p>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-600 mb-2">المشاركون:</div>
                    <div className="flex flex-wrap gap-2">
                      {story.participants.map((participant, pIndex) => (
                        <span key={pIndex} className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                          {participant}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="text-sm text-gray-600 mb-1">الأثر:</div>
                    <div className="text-sm font-medium text-gray-900">{story.impact}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="الفعاليات القادمة"
            description="فعاليات ومؤتمرات قادمة تعزز التعاون بين البلدين"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-2" />
                        {new Date(event.date).toLocaleDateString('ar-SA')} • {event.time}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location} - {event.city}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Users className="w-4 h-4 mr-2" />
                        {event.attendees} مشارك متوقع
                      </div>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded mb-2 block">
                      {event.category}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      event.status === 'التسجيل مفتوح' 
                        ? 'bg-blue-100 text-blue-600' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                </div>

                <button className="w-full px-4 py-2 border border-green-600 text-green-600 font-medium rounded-lg hover:bg-green-600 hover:text-white transition-all duration-200">
                  {event.status === 'التسجيل مفتوح' ? 'سجل الآن' : 'تفاصيل أكثر'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="شركاؤنا"
            description="المؤسسات والشركات الشريكة في بناء الجسور"
            className="mb-12"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {partnerships.map((partner, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition-shadow duration-300 group text-center">
                <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                  <div className="text-2xl font-bold text-gray-400">
                    {partner.name.charAt(0)}
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1 group-hover:text-green-600 transition-colors">
                  {partner.name}
                </h3>
                <div className="text-xs text-gray-500 mb-2">{partner.type}</div>
                <div className="text-xs text-green-600 font-medium">
                  {partner.projects} مشروع
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bridges Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="معرض الجسور"
            description="صور وفيديوهات من فعاليات ومشاريع الجسور"
            className="mb-12"
          />

          <MediaGallery items={galleryItems} />
        </div>
      </section>

      {/* Bridge Builder Program */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">برنامج بناة الجسور</h2>
            <p className="text-xl opacity-90">انضم إلى مجتمع بناة الجسور وساهم في تقوية الروابط</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">كيف تصبح بانياً للجسور</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">سجل في البرنامج</h4>
                    <p className="text-sm opacity-90">انضم إلى مجتمع بناة الجسور</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">اختر مجال اهتمامك</h4>
                    <p className="text-sm opacity-90">حدد المجال الذي تريد المساهمة فيه</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">شارك في المشاريع</h4>
                    <p className="text-sm opacity-90">ساهم في المشاريع والمبادرات</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">ابني شبكتك</h4>
                    <p className="text-sm opacity-90">تواصل مع بناة الجسور الآخرين</p>
                  </div>
                </div>
              </div>
              <button className="mt-8 px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                انضم للبرنامج
              </button>
            </div>
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-6">إحصائيات البرنامج</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-bold mb-2">450</div>
                    <div className="text-sm opacity-75">بانٍ نشط</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">89</div>
                    <div className="text-sm opacity-75">مشروع محقق</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">25</div>
                    <div className="text-sm opacity-75">شراكة جديدة</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">12</div>
                    <div className="text-sm opacity-75">دولة مشاركة</div>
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
            ابني جسراً جديداً
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            لديك فكرة لمشروع أو شراكة جديدة؟ شاركنا فكرتك وساعدنا في بناء المزيد من الجسور
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center">
              <Bridge className="w-5 h-5 mr-2" />
              اقترح مشروعاً
            </button>
            <button className="px-8 py-4 border-2 border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition-all duration-200">
              تصفح المشاريع
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}