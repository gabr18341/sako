import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';
import { PageTitle } from '@/components/SectionTitle';
import SectionTitle from '@/components/SectionTitle';
import Card from '@/components/Card';
import MediaGallery from '@/components/MediaGallery';
import { Mic, Volume2, Radio, Headphones, Music, Play, Pause, SkipForward, Heart, Share2, Download } from 'lucide-react';

export default function VoicesPage() {
  const t = useTranslations();

  const voiceCategories = [
    {
      title: 'البودكاست',
      description: 'برامج صوتية تناقش مواضيع ثقافية واجتماعية',
      image: '/images/voices/podcast.jpg',
      category: 'بودكاست',
      href: '/voices/podcast',
      episodeCount: '45 حلقة',
      icon: '🎙️'
    },
    {
      title: 'الموسيقى التقليدية',
      description: 'تسجيلات للموسيقى التراثية من البلدين',
      image: '/images/voices/traditional.jpg',
      category: 'تراث',
      href: '/voices/traditional',
      episodeCount: '78 تسجيل',
      icon: '🎵'
    },
    {
      title: 'قصص مسموعة',
      description: 'حكايات وقصص باللغتين العربية والكورية',
      image: '/images/voices/stories.jpg',
      category: 'قصص',
      href: '/voices/stories',
      episodeCount: '32 قصة',
      icon: '📚'
    },
    {
      title: 'دروس اللغة',
      description: 'تعلم اللغة العربية والكورية بطريقة تفاعلية',
      image: '/images/voices/language.jpg',
      category: 'تعليم',
      href: '/voices/language',
      episodeCount: '67 درس',
      icon: '🗣️'
    }
  ];

  const featuredPodcasts = [
    {
      title: 'جسور الثقافة',
      host: 'أحمد الغامدي و كيم مين جو',
      description: 'برنامج أسبوعي يناقش التبادل الثقافي بين السعودية وكوريا',
      image: '/images/podcasts/cultural-bridges.jpg',
      duration: '45 دقيقة',
      episodes: 24,
      rating: 4.8,
      category: 'ثقافة',
      featured: true,
      tags: ['ثقافة', 'تبادل', 'حوار']
    },
    {
      title: 'نكهات وألحان',
      host: 'سارة الزهراني',
      description: 'استكشاف الطعام والموسيقى في الثقافتين السعودية والكورية',
      image: '/images/podcasts/flavors-melodies.jpg',
      duration: '30 دقيقة',
      episodes: 18,
      rating: 4.9,
      category: 'طعام وموسيقى',
      featured: true,
      tags: ['طعام', 'موسيقى', 'ثقافة']
    },
    {
      title: 'حكايات من الشرق',
      host: 'محمد كيم',
      description: 'قصص وحكايات تراثية من كلا البلدين',
      image: '/images/podcasts/eastern-tales.jpg',
      duration: '25 دقيقة',
      episodes: 31,
      rating: 4.7,
      category: 'تراث',
      featured: true,
      tags: ['تراث', 'قصص', 'تاريخ']
    }
  ];

  const liveShows = [
    {
      title: 'صباح SAKO',
      time: '08:00 - 10:00',
      host: 'فاطمة الأحمد',
      description: 'برنامج صباحي يومي يناقش الأخبار والثقافة',
      listeners: 1250,
      status: 'live',
      category: 'إخباري'
    },
    {
      title: 'موسيقى بلا حدود',
      time: '14:00 - 16:00',
      host: 'لي سونغ هو',
      description: 'أفضل الأغاني من السعودية وكوريا',
      listeners: 890,
      status: 'live',
      category: 'موسيقى'
    },
    {
      title: 'مساء الحكايات',
      time: '20:00 - 21:00',
      host: 'خالد كيم',
      description: 'قصص وحكايات مسائية للعائلة',
      listeners: 650,
      status: 'upcoming',
      category: 'قصص'
    },
    {
      title: 'ليلة الشعر',
      time: '22:00 - 23:00',
      host: 'نورا الشمري',
      description: 'أمسية شعرية أسبوعية',
      listeners: 420,
      status: 'upcoming',
      category: 'شعر'
    }
  ];

  const popularEpisodes = [
    {
      title: 'رحلة الطعام الكوري إلى السعودية',
      podcast: 'نكهات وألحان',
      duration: '32:15',
      plays: 15420,
      date: '2024-01-15',
      description: 'كيف وصل الطعام الكوري إلى المملكة وأصبح جزءاً من ثقافتنا',
      category: 'طعام'
    },
    {
      title: 'الخط العربي والكاليجرافي الكوري',
      podcast: 'جسور الثقافة',
      duration: '28:45',
      plays: 12350,
      date: '2024-01-12',
      description: 'مقارنة بين فنون الخط في الثقافتين',
      category: 'فن'
    },
    {
      title: 'أسطورة الأميرة والتنين',
      podcast: 'حكايات من الشرق',
      duration: '22:30',
      plays: 18750,
      date: '2024-01-10',
      description: 'حكاية تراثية كورية مترجمة للعربية',
      category: 'تراث'
    },
    {
      title: 'تعلم الكورية: الأرقام والألوان',
      podcast: 'دروس اللغة',
      duration: '15:20',
      plays: 9840,
      date: '2024-01-08',
      description: 'درس تفاعلي لتعلم الأرقام والألوان بالكورية',
      category: 'تعليم'
    }
  ];

  const musicPlaylists = [
    {
      title: 'أصوات التراث',
      description: 'مجموعة من الأغاني التراثية السعودية والكورية',
      tracks: 24,
      duration: '1:45:30',
      image: '/images/playlists/heritage.jpg',
      category: 'تراث'
    },
    {
      title: 'الاندماج الموسيقي',
      description: 'أغاني تجمع بين الأنماط الموسيقية من البلدين',
      tracks: 18,
      duration: '1:12:45',
      image: '/images/playlists/fusion.jpg',
      category: 'اندماج'
    },
    {
      title: 'أصوات الشباب',
      description: 'أحدث الأغاني من الفنانين الشباب',
      tracks: 32,
      duration: '2:08:15',
      image: '/images/playlists/youth.jpg',
      category: 'معاصر'
    },
    {
      title: 'موسيقى للاسترخاء',
      description: 'موسيقى هادئة للاسترخاء والتأمل',
      tracks: 15,
      duration: '58:20',
      image: '/images/playlists/relaxing.jpg',
      category: 'استرخاء'
    }
  ];

  const galleryItems = [
    {
      type: 'audio',
      src: '/audio/traditional-song.mp3',
      title: 'أغنية تراثية سعودية',
      duration: '4:32'
    },
    {
      type: 'video',
      src: '/videos/podcast-recording.mp4',
      poster: '/images/gallery/voices1.jpg',
      title: 'تسجيل بودكاست جسور الثقافة'
    },
    {
      type: 'audio',
      src: '/audio/korean-folk.mp3',
      title: 'موسيقى شعبية كورية',
      duration: '3:45'
    },
    {
      type: 'image',
      src: '/images/gallery/voices2.jpg',
      alt: 'Recording Studio',
      title: 'استوديو التسجيل'
    },
    {
      type: 'audio',
      src: '/audio/fusion-track.mp3',
      title: 'مقطوعة اندماج موسيقي',
      duration: '5:12'
    },
    {
      type: 'video',
      src: '/videos/live-performance.mp4',
      poster: '/images/gallery/voices3.jpg',
      title: 'عرض موسيقي مباشر'
    }
  ];

  return (
    <PageLayout>
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageTitle
            title="أصوات SAKO"
            subtitle="الأصوات والموسيقى"
            description="منصة صوتية تجمع البودكاست والموسيقى والقصص المسموعة من الثقافتين السعودية والكورية"
            breadcrumbs={[
              { label: 'الرئيسية', href: '/' },
              { label: 'أصوات SAKO', href: '/voices' }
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
                {/* Sound Wave Animation */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-8 left-8 w-2 h-16 bg-white rounded animate-pulse"></div>
                  <div className="absolute top-4 left-12 w-2 h-24 bg-white rounded animate-pulse delay-100"></div>
                  <div className="absolute top-12 left-16 w-2 h-12 bg-white rounded animate-pulse delay-200"></div>
                  <div className="absolute top-6 left-20 w-2 h-20 bg-white rounded animate-pulse delay-300"></div>
                  <div className="absolute top-10 left-24 w-2 h-14 bg-white rounded animate-pulse delay-400"></div>
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
                  <Volume2 className="w-16 h-16 mb-6 text-purple-300" />
                  <h3 className="text-2xl font-bold mb-4">أصوات SAKO</h3>
                  <p className="text-lg opacity-90 mb-6">حيث تلتقي الأصوات وتتناغم الثقافات</p>
                  <div className="flex space-x-6">
                    <div className="text-center">
                      <Mic className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">استمع</div>
                    </div>
                    <div className="text-center">
                      <Headphones className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">تفاعل</div>
                    </div>
                    <div className="text-center">
                      <Share2 className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm">شارك</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle
                title="عالم من الأصوات والموسيقى"
                description="اكتشف مجموعة متنوعة من المحتوى الصوتي الذي يجمع بين الثقافتين السعودية والكورية. من البودكاست الثقافية إلى الموسيقى التراثية والقصص المسموعة"
              />
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Radio className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">بودكاست متنوع</h3>
                    <p className="text-gray-600">برامج صوتية تناقش الثقافة والفن والحياة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Music className="w-6 h-6 text-pink-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">موسيقى أصيلة</h3>
                    <p className="text-gray-600">تسجيلات موسيقية تراثية ومعاصرة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="flex-shrink-0">
                    <Headphones className="w-6 h-6 text-indigo-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">تجربة تفاعلية</h3>
                    <p className="text-gray-600">استمع وتفاعل وشارك المحتوى</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Voice Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="أقسام المحتوى الصوتي"
            description="استكشف مختلف أنواع المحتوى الصوتي المتاح"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {voiceCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute top-4 right-4 text-3xl">{category.icon}</div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm opacity-75">{category.category}</div>
                    <div className="text-lg font-bold">{category.title}</div>
                    <div className="text-xs opacity-75 mt-1">{category.episodeCount}</div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <button className="text-purple-600 hover:text-purple-700 font-medium group-hover:translate-x-1 transition-transform">
                    استكشف المحتوى ←
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Podcasts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="بودكاست مميز"
            description="أفضل البرامج الصوتية التي تجمع بين الثقافتين"
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredPodcasts.map((podcast, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-video bg-gray-200 relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Mic className="w-3 h-3 mr-1" />
                    مميز
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    {podcast.duration}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-200 group-hover:scale-110">
                      <Play className="w-8 h-8 text-purple-600 ml-1" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-purple-600 font-medium">{podcast.category}</span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <span className="text-yellow-500 mr-1">★</span>
                      {podcast.rating}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {podcast.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{podcast.description}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {podcast.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600">{podcast.host}</div>
                      <div className="text-xs text-gray-500">{podcast.episodes} حلقة</div>
                    </div>
                    <button className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors">
                      استمع الآن
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Shows */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="البرامج المباشرة"
            description="استمع للبرامج المباشرة على مدار اليوم"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {liveShows.map((show, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 mr-3">{show.title}</h3>
                      {show.status === 'live' && (
                        <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center animate-pulse">
                          <div className="w-2 h-2 bg-white rounded-full mr-1"></div>
                          مباشر
                        </span>
                      )}
                      {show.status === 'upcoming' && (
                        <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          قريباً
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{show.description}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-4">{show.time}</span>
                      <span className="mr-4">{show.host}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {show.category}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-gray-500 text-sm">
                    <Headphones className="w-4 h-4 mr-1" />
                    {show.listeners} مستمع
                  </div>
                  <button className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    show.status === 'live' 
                      ? 'bg-red-600 text-white hover:bg-red-700' 
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}>
                    {show.status === 'live' ? 'استمع الآن' : 'تذكيرني'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Episodes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="الحلقات الأكثر استماعاً"
            description="أشهر الحلقات والتسجيلات الصوتية"
            className="mb-12"
          />

          <div className="space-y-4">
            {popularEpisodes.map((episode, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 space-x-reverse flex-1">
                    <div className="flex-shrink-0">
                      <button className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center hover:bg-purple-200 transition-colors group-hover:scale-110 duration-200">
                        <Play className="w-6 h-6 text-purple-600 ml-1" />
                      </button>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                        {episode.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2">{episode.description}</p>
                      <div className="flex items-center text-sm text-gray-500 space-x-4 space-x-reverse">
                        <span>{episode.podcast}</span>
                        <span>{episode.duration}</span>
                        <span>{episode.plays.toLocaleString()} استماع</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {episode.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                      <Share2 className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-500 transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Music Playlists */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="قوائم الموسيقى"
            description="مجموعات موسيقية منتقاة بعناية"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {musicPlaylists.map((playlist, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="aspect-square bg-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-lg font-bold mb-1">{playlist.title}</div>
                    <div className="text-xs opacity-75">{playlist.tracks} مقطوعة • {playlist.duration}</div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-200">
                      <Play className="w-8 h-8 text-purple-600 ml-1" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 text-sm mb-3">{playlist.description}</p>
                  <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">
                    {playlist.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voices Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="معرض الأصوات"
            description="مجموعة من التسجيلات الصوتية والمرئية"
            className="mb-12"
          />

          <MediaGallery items={galleryItems} />
        </div>
      </section>

      {/* Voice Studio */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">استوديو الأصوات</h2>
            <p className="text-xl opacity-90">أنشئ وسجل المحتوى الصوتي الخاص بك</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">ما نوفره لك</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">استوديو تسجيل متقدم</h4>
                    <p className="text-sm opacity-90">معدات تسجيل احترافية وبيئة صوتية مثالية</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">دعم فني متخصص</h4>
                    <p className="text-sm opacity-90">فريق من المختصين لمساعدتك في الإنتاج</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">منصة نشر وتوزيع</h4>
                    <p className="text-sm opacity-90">انشر محتواك على جميع المنصات الصوتية</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">ورش تدريبية</h4>
                    <p className="text-sm opacity-90">تعلم فنون الإذاعة والتسجيل الصوتي</p>
                  </div>
                </div>
              </div>
              <button className="mt-8 px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                احجز جلسة تسجيل
              </button>
            </div>
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-6">إحصائيات الاستوديو</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-bold mb-2">250+</div>
                    <div className="text-sm opacity-75">حلقة مسجلة</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">45</div>
                    <div className="text-sm opacity-75">مبدع نشط</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">1.2M</div>
                    <div className="text-sm opacity-75">ساعة استماع</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">89</div>
                    <div className="text-sm opacity-75">بودكاست نشط</div>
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
            شارك صوتك مع العالم
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            لديك قصة تحكيها أو موهبة صوتية؟ انضم إلى مجتمع أصوات SAKO وشارك إبداعك
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors duration-200 flex items-center justify-center">
              <Mic className="w-5 h-5 mr-2" />
              ابدأ التسجيل
            </button>
            <button className="px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-200">
              تصفح المحتوى
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}