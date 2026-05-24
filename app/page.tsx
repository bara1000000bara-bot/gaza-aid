'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const DEMO_AID = [
  { id:1, title:'مساعدة نقدية طارئة', category:'financial', org:'UNRWA', url:'https://www.unrwa.org', status:'open', trust:'verified', description:'مساعدة نقدية للأسر المتضررة' },
  { id:2, title:'سلة غذاء أساسية', category:'food', org:'WFP', url:'https://www.wfp.org/countries/palestine', status:'open', trust:'verified', description:'توزيع سلال غذائية للأسر النازحة' },
  { id:3, title:'رعاية صحية مجانية', category:'health', org:'WHO', url:'https://www.emro.who.int/pse/', status:'open', trust:'verified', description:'خدمات طبية مجانية شاملة' },
  { id:4, title:'منح دراسية عاجلة', category:'education', org:'UNICEF', url:'https://www.unicef.org/sop', status:'open', trust:'verified', description:'منح للطلاب المتضررين' },
  { id:5, title:'حليب وحفاضات للرضّع', category:'food', org:'UNICEF', url:'https://www.unicef.org/sop', status:'open', trust:'verified', description:'للأطفال الرضّع والأمهات' },
  { id:6, title:'علاج نفسي مجاني', category:'health', org:'أطباء بلا حدود', url:'https://www.msf.org', status:'open', trust:'verified', description:'جلسات دعم نفسي مجانية' },
]

const DEMO_JOBS = [
  { id:1, title:'مترجم عربي إنجليزي', org:'UNDP', type:'remote', location:'عن بُعد', salary:'800$', deadline:'30 يونيو', url:'https://jobs.undp.org' },
  { id:2, title:'ممرض طوارئ', org:'الصليب الأحمر', type:'local', location:'غزة', salary:'600$', deadline:'15 يونيو', url:'https://www.icrc.org' },
  { id:3, title:'مطور ويب', org:'Gaza Sky Geeks', type:'remote', location:'عن بُعد', salary:'1200$', deadline:'مستمر', url:'https://gazaskygeeks.com' },
  { id:4, title:'برنامج تدريب معلمين', org:'وزارة التعليم', type:'training', location:'متعدد', salary:'مكافأة', deadline:'20 يونيو', url:'#' },
]

const CAT_COLORS: Record<string, string> = {
  financial: 'bg-green-100 text-green-800',
  food: 'bg-yellow-100 text-yellow-800',
  health: 'bg-red-100 text-red-800',
  education: 'bg-blue-100 text-blue-800',
}
const CAT_LABELS: Record<string, string> = {
  financial:'مالية', food:'غذاء', health:'علاج', education:'تعليم'
}
const JOB_LABELS: Record<string, string> = {
  local:'محلية', remote:'عن بُعد', training:'تدريب'
}

export default function Home() {
  const [page, setPage] = useState<'aid'|'jobs'>('aid')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [aidData, setAidData] = useState(DEMO_AID)
  const [jobData, setJobData] = useState(DEMO_JOBS)
  const [toast, setToast] = useState('')

  useEffect(() => {
    async function loadFromDB() {
      try {
        const { data: aid } = await supabase.from('aid_links').select('*')
        const { data: jobs } = await supabase.from('job_links').select('*')
        if (aid && aid.length > 0) setAidData(aid as typeof DEMO_AID)
        if (jobs && jobs.length > 0) setJobData(jobs as typeof DEMO_JOBS)
      } catch {}
    }
    loadFromDB()
  }, [])

  function showToast(msg: string) {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  const filteredAid = aidData.filter(a => {
    const matchCat = filter === 'all' || filter === 'open' ? true : a.category === filter
    const matchStatus = filter === 'open' ? a.status === 'open' : true
    const matchSearch = !search || a.title.includes(search) || a.org.includes(search)
    return matchCat && matchStatus && matchSearch
  })

  const filteredJobs = jobData.filter(j => {
    const matchType = filter === 'all' ? true : j.type === filter
    const matchSearch = !search || j.title.includes(search) || j.org.includes(search)
    return matchType && matchSearch
  })

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">

      {/* شريط التنقل */}
      <nav className="bg-green-900 sticky top-0 z-50 shadow-lg">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <span className="text-white font-bold text-base flex items-center gap-2">
            📍 مركز المساعدات
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => { setPage('aid'); setFilter('all') }}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${page==='aid' ? 'bg-white/20 text-white' : 'text-white/70 hover:text-white'}`}
            >
              ❤️ المساعدات
            </button>
            <button
              onClick={() => { setPage('jobs'); setFilter('all') }}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${page==='jobs' ? 'bg-white/20 text-white' : 'text-white/70 hover:text-white'}`}
            >
              💼 الوظائف
            </button>
          </div>
          <div className="flex items-center bg-white/15 rounded-lg px-3 gap-2">
            <span className="text-white/60 text-sm">🔍</span>
            <input
              type="text"
              placeholder="ابحث..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent text-white placeholder-white/50 text-sm py-2 outline-none w-32"
            />
          </div>
        </div>
      </nav>

      {/* الهيدر */}
      <div className="bg-gradient-to-br from-green-900 to-green-800 text-white py-8 px-4 text-center">
        <h1 className="text-2xl font-black mb-1">كل المساعدات في مكان واحد</h1>
        <p className="text-white/70 text-sm mb-5">روابط موثوقة ومحدّثة للمساعدات والوظائف</p>
        <div className="flex justify-center gap-8">
          <div><div className="text-2xl font-bold text-yellow-400">{aidData.length}</div><div className="text-xs text-white/60">رابط مساعدة</div></div>
          <div><div className="text-2xl font-bold text-yellow-400">{aidData.filter(a=>a.status==='open').length}</div><div className="text-xs text-white/60">مفتوح الآن</div></div>
          <div><div className="text-2xl font-bold text-yellow-400">{jobData.length}</div><div className="text-xs text-white/60">فرصة عمل</div></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-5">

        {/* فلاتر المساعدات */}
        {page === 'aid' && (
          <>
            <div className="flex gap-2 mb-4 flex-wrap">
              {[['all','الكل'],['financial','مالية'],['food','غذاء'],['health','علاج'],['education','تعليم'],['open','مفتوح فقط']].map(([val,lbl]) => (
                <button key={val} onClick={() => setFilter(val)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${filter===val ? 'bg-green-900 text-white border-green-900' : 'bg-white text-gray-500 border-gray-200 hover:border-green-700 hover:text-green-800'}`}>
                  {lbl}
                </button>
              ))}
            </div>
            <div className="text-xs text-gray-400 mb-3">{filteredAid.length} رابط</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredAid.map(a => (
                <div key={a.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
                  <div className="h-1 bg-green-800" />
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${CAT_COLORS[a.category]||'bg-gray-100 text-gray-600'}`}>
                        {CAT_LABELS[a.category]||a.category}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${a.status==='open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                        {a.status==='open' ? '🟢 مفتوح' : '🔴 مغلق'}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-gray-800 mb-1">{a.title}</h3>
                    <p className="text-xs text-gray-400 mb-1">🏢 {a.org}</p>
                    <p className="text-xs text-gray-500 mb-3 leading-relaxed">{a.description}</p>
                    <div className="flex gap-2">
                      {a.status === 'open' ? (
                        <a href={a.url} target="_blank" rel="noopener noreferrer"
                          className="flex-1 bg-green-800 text-white text-xs py-2 rounded-lg text-center font-medium hover:bg-green-700 transition-colors">
                          سجّل الآن ↗
                        </a>
                      ) : (
                        <span className="flex-1 bg-gray-100 text-gray-400 text-xs py-2 rounded-lg text-center">مغلق</span>
                      )}
                      <button onClick={() => { navigator.clipboard?.writeText(a.url); showToast('تم نسخ الرابط ✅') }}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-xs text-gray-500 hover:border-green-700 hover:text-green-800 transition-colors">
                        نسخ
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {filteredAid.length === 0 && (
                <div className="col-span-3 text-center py-12 text-gray-400">
                  <div className="text-4xl mb-2">🔍</div>
                  <p>لا توجد نتائج</p>
                </div>
              )}
            </div>
          </>
        )}

        {/* صفحة الوظائف */}
        {page === 'jobs' && (
          <>
            <div className="flex gap-2 mb-4 flex-wrap">
              {[['all','الكل'],['local','محلية'],['remote','عن بُعد'],['training','تدريب']].map(([val,lbl]) => (
                <button key={val} onClick={() => setFilter(val)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${filter===val ? 'bg-green-900 text-white border-green-900' : 'bg-white text-gray-500 border-gray-200 hover:border-green-700 hover:text-green-800'}`}>
                  {lbl}
                </button>
              ))}
            </div>
            <div className="text-xs text-gray-400 mb-3">{filteredJobs.length} فرصة</div>
            <div className="flex flex-col gap-3">
              {filteredJobs.map(j => (
                <div key={j.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-xl flex-shrink-0">💼</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm text-gray-800 mb-1">{j.title}</h3>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                      <span>🏢 {j.org}</span>
                      <span>📍 {j.location}</span>
                      <span>💰 {j.salary}</span>
                      <span>📅 {j.deadline}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${j.type==='remote'?'bg-blue-100 text-blue-700':j.type==='training'?'bg-purple-100 text-purple-700':'bg-green-100 text-green-700'}`}>
                      {JOB_LABELS[j.type]||j.type}
                    </span>
                    <a href={j.url} target="_blank" rel="noopener noreferrer"
                      className="bg-green-800 text-white text-xs px-3 py-1.5 rounded-lg font-medium hover:bg-green-700 transition-colors">
                      تقدّم ↗
                    </a>
                  </div>
                </div>
              ))}
              {filteredJobs.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <div className="text-4xl mb-2">🔍</div>
                  <p>لا توجد نتائج</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* إشعار النسخ */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm shadow-xl z-50 animate-bounce">
          {toast}
        </div>
      )}
    </div>
  )
}
