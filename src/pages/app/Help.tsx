import { useState } from 'react'
import { faqItems } from '../../data/mockData'
import { TopBar } from '../../components/layout/TopBar'
import { Button } from '../../components/ui/Button'

export function Help() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [chatOpen, setChatOpen] = useState(false)
  const [message, setMessage] = useState('')

  return (
    <div className="flex flex-col h-full">
      <TopBar title="Help center" back />
      <div className="screen-scroll no-nav px-4 page-enter pb-8">
        <div className="grid grid-cols-2 gap-3 mt-4">
          <button type="button" onClick={() => setChatOpen(true)} className="card-premium p-4 text-left ripple-host">
            <span className="text-2xl">💬</span>
            <p className="font-bold text-sm mt-2">Live chat</p>
            <p className="text-xs text-[var(--color-text-muted)]">Avg. 2 min reply</p>
          </button>
          <button type="button" className="card-premium p-4 text-left ripple-host">
            <span className="text-2xl">🎫</span>
            <p className="font-bold text-sm mt-2">Raise ticket</p>
            <p className="text-xs text-[var(--color-text-muted)]">Track status</p>
          </button>
        </div>

        <h3 className="font-bold mt-8 mb-3">FAQ</h3>
        <div className="space-y-2">
          {faqItems.map((item, i) => (
            <div key={item.q} className="card-premium overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-4 text-left font-semibold text-sm flex justify-between"
              >
                {item.q}
                <span>{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && (
                <p className="px-4 pb-4 text-sm text-[var(--color-text-muted)]">{item.a}</p>
              )}
            </div>
          ))}
        </div>

        <div className="card-premium p-4 mt-6">
          <p className="font-bold text-sm">Contact support</p>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">support@tgdcharge.com</p>
          <p className="text-sm text-ev-600 font-semibold mt-1">1800-EV-CHARGE</p>
        </div>
      </div>

      {chatOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col max-w-[430px] mx-auto bg-[var(--color-surface)]">
          <header className="safe-top px-4 py-3 flex items-center justify-between border-b border-[var(--color-border)]">
            <h2 className="font-bold">Chat support</h2>
            <button type="button" onClick={() => setChatOpen(false)} className="text-sm text-ev-600 font-medium">
              Close
            </button>
          </header>
          <div className="flex-1 p-4 space-y-3 overflow-y-auto">
            <div className="bg-surface-2 rounded-2xl rounded-tl-sm p-3 text-sm max-w-[85%]">
              Hi! How can we help you with your charging session today?
            </div>
          </div>
          <div className="p-4 border-t flex gap-2 safe-bottom">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 h-12 px-4 rounded-2xl bg-surface-2 border"
            />
            <Button onClick={() => setMessage('')}>Send</Button>
          </div>
        </div>
      )}
    </div>
  )
}
