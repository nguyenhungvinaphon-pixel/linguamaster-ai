'use client'

import { useEffect, useState, FormEvent } from 'react'
import { createClient } from '@/utils/supabase/client'

type Vocab = {
  id: string
  word: string
  meaning: string
  example: string | null
  created_at: string
}

export default function HomePage() {
  const [supabase] = useState(() => createClient())
  const [items, setItems] = useState<Vocab[]>([])
  const [word, setWord] = useState('')
  const [meaning, setMeaning] = useState('')
  const [example, setExample] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  async function loadVocab() {
    setLoading(true)
    const { data, error } = await supabase
      .from('vocabularies')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setMessage(`Lỗi tải dữ liệu: ${error.message}`)
    } else {
      setItems(data ?? [])
    }
    setLoading(false)
  }

  useEffect(() => {
    loadVocab()
  }, [])

  async function handleAdd(e: FormEvent) {
    e.preventDefault()
    if (!word.trim() || !meaning.trim()) return

    setSaving(true)
    setMessage(null)

    const { error } = await supabase.from('vocabularies').insert({
      word: word.trim(),
      meaning: meaning.trim(),
      example: example.trim() || null,
    })

    if (error) {
      setMessage(`Lỗi lưu từ: ${error.message}`)
    } else {
      setWord('')
      setMeaning('')
      setExample('')
      setMessage('Đã lưu vào Supabase!')
      await loadVocab()
    }
    setSaving(false)
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <header className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-emerald-400">
            Linguamaster AI
          </p>
          <h1 className="text-3xl font-bold">Sổ tay từ vựng</h1>
          <p className="text-sm text-slate-400">
            Thêm và xem từ vựng lưu trực tiếp trên Supabase.
          </p>
        </header>

        <form
          onSubmit={handleAdd}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-3"
        >
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Từ vựng (vd: serendipity)"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              className="rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-400"
              required
            />
            <input
              type="text"
              placeholder="Nghĩa (vd: cơ duyên may mắn)"
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              className="rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-400"
              required
            />
          </div>
          <input
            type="text"
            placeholder="Câu ví dụ (không bắt buộc)"
            value={example}
            onChange={(e) => setExample(e.target.value)}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-400"
          />
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-emerald-300">{message ?? ''}</span>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-semibold px-4 py-2 text-sm transition"
            >
              {saving ? 'Đang lưu...' : 'Thêm từ'}
            </button>
          </div>
        </form>

        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-300">
            Danh sách ({items.length})
          </h2>

          {loading ? (
            <p className="text-sm text-slate-400">Đang tải...</p>
          ) : items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-800 p-6 text-center text-sm text-slate-400">
              Chưa có từ nào. Thử thêm từ đầu tiên ở trên!
            </div>
          ) : (
            <ul className="space-y-2.5">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-1"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-emerald-300">
                      {item.word}
                    </span>
                    <span className="text-sm text-slate-200">{item.meaning}</span>
                  </div>
                  {item.example && (
                    <p className="text-xs text-slate-400 italic">
                      “{item.example}”
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}
