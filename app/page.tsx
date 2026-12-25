import { createClient } from '@/utils/supabase/client'

export default function HomePage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const hasKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY)

  let clientReady = false
  try {
    const supabase = createClient()
    clientReady = Boolean(supabase)
  } catch {
    clientReady = false
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-emerald-400">
            Linguamaster AI
          </p>
          <h1 className="text-3xl font-bold">
            Khung ứng dụng đã sẵn sàng
          </h1>
          <p className="text-sm text-slate-400">
            Next.js 16 + Tailwind + Supabase SSR trên GitHub Codespaces.
          </p>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2 text-sm">
          <div>Supabase URL: <span className="text-emerald-300">{supabaseUrl || 'Chưa có'}</span></div>
          <div>Publishable Key: <span className="text-emerald-300">{hasKey ? 'Đã nạp' : 'Thiếu'}</span></div>
          <div>Client khởi tạo: <span className="text-emerald-300">{clientReady ? 'OK' : 'Lỗi'}</span></div>
        </div>

        <div className="text-sm text-slate-300 space-y-1">
          <p className="font-medium text-white">Bước tiếp theo đề xuất:</p>
          <p>1. Tạo bảng từ vựng / bài học trong Supabase SQL Editor.</p>
          <p>2. Thêm trang đăng nhập (Auth) hoặc danh sách flashcard.</p>
        </div>
      </div>
    </main>
  )
}
