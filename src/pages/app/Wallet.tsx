import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { transactions } from '../../data/mockData'
import { TopBar } from '../../components/layout/TopBar'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'

export function Wallet() {
  const { walletBalance, rechargeWallet, showSnackbar } = useApp()
  const [rechargeOpen, setRechargeOpen] = useState(false)
  const [amount, setAmount] = useState(500)

  const recharge = () => {
    rechargeWallet(amount)
    showSnackbar(`₹${amount} added to wallet`)
    setRechargeOpen(false)
  }

  return (
    <div className="flex flex-col h-full">
      <TopBar title="Wallet" back />
      <div className="screen-scroll no-nav px-4 page-enter">
        <div className="mt-4 rounded-3xl gradient-hero text-white p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-electric/20 rounded-full blur-3xl" />
          <p className="text-sm text-white/70">Available balance</p>
          <p className="text-4xl font-extrabold mt-1">₹{walletBalance.toLocaleString('en-IN')}</p>
          <Button
            variant="secondary"
            className="mt-4 bg-white/20 border-white/30 text-white"
            onClick={() => setRechargeOpen(true)}
          >
            Recharge wallet
          </Button>
        </div>

        <div className="flex gap-2 mt-6 overflow-x-auto no-scrollbar">
          {[100, 500, 1000, 2000].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => {
                setAmount(a)
                setRechargeOpen(true)
              }}
              className="shrink-0 px-4 py-2 rounded-xl bg-surface-2 font-semibold text-sm"
            >
              +₹{a}
            </button>
          ))}
        </div>

        <h3 className="font-bold mt-8 mb-3">Transactions</h3>
        <div className="space-y-2 pb-8">
          {transactions.map((tx) => (
            <div key={tx.id} className="card-premium p-4 flex justify-between items-center">
              <div>
                <p className="font-medium text-sm">{tx.label}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{tx.date}</p>
              </div>
              <span
                className={`font-bold ${
                  tx.type === 'credit' || tx.type === 'refund' ? 'text-ev-600' : 'text-[var(--color-text)]'
                }`}
              >
                {tx.type === 'debit' ? '-' : '+'}₹{tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Modal open={rechargeOpen} onClose={() => setRechargeOpen(false)} title="Recharge wallet">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="w-full h-14 px-4 rounded-2xl bg-surface-2 border mb-4"
        />
        <Button fullWidth onClick={recharge}>
          Add ₹{amount}
        </Button>
      </Modal>
    </div>
  )
}
