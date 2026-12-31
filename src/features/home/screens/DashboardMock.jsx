import { Bell, CalendarCheck, Car, History, LayoutDashboard, Plus, Search, Users, Wallet, Wrench } from 'lucide-react'
import { LogoMark } from '@/components/ui'
import { cn } from '@/utils/cn'

const navItems = [
  { label: 'Home', icon: LayoutDashboard, active: true },
  { label: 'Bookings', icon: CalendarCheck },
  { label: 'Vehicles', icon: Car },
  { label: 'Mechanics', icon: Users },
  { label: 'History', icon: History },
  { label: 'Wallet', icon: Wallet },
]

const bookings = [
  { job: 'Brake pad replacement', mechanic: 'Tunde A.', date: '12 Nov', status: 'Confirmed' },
  { job: 'Engine diagnostics', mechanic: 'Chiamaka O.', date: '18 Nov', status: 'Pending' },
  { job: 'Battery health check', mechanic: 'Bello K.', date: '02 Dec', status: 'Pending' },
]

/** Illustration of the Autowave web dashboard used in the hero. */
export default function DashboardMock() {
  return (
    <div
      className="grid min-h-[420px] grid-cols-[180px_1fr] overflow-hidden rounded-t-[10px] bg-white text-[12px] text-ink shadow-lg"
      aria-hidden="true"
    >
      <aside className="border-r border-line px-3.5 py-4.5">
        <p className="mb-6 flex items-center gap-2 font-display text-[15px] font-semibold">
          <LogoMark size={18} /> Autowave
        </p>
        <ul className="grid gap-1">
          {navItems.map(({ label, icon: Icon, active }) => (
            <li
              key={label}
              className={cn(
                'flex items-center gap-2.5 rounded-base px-2.5 py-[9px]',
                active ? 'bg-surface font-semibold text-ink' : 'text-muted',
              )}
            >
              <Icon size={14} /> {label}
            </li>
          ))}
        </ul>
      </aside>

      <div className="px-6 pb-6">
        <div className="-mx-6 mb-5 flex h-13 items-center justify-between border-b border-line px-6 text-[14px]">
          <strong>Home</strong>
          <span className="flex gap-3.5 text-muted">
            <Search size={14} /> <Bell size={14} />
          </span>
        </div>

        <div className="mb-5 grid grid-cols-[1fr_1fr] gap-4">
          <div className="grid gap-1 rounded-md border border-line p-4">
            <p className="flex items-center gap-1 text-muted">Vehicle health</p>
            <strong className="font-display text-[24px] font-semibold">
              82<small className="text-[13px] text-muted">/100</small>
            </strong>
            <span className="flex items-center gap-1 text-muted">Toyota Corolla · 2016</span>
          </div>
          <div className="grid gap-1 rounded-md border border-line p-4">
            <p className="flex items-center gap-1 text-muted">Wallet balance</p>
            <strong className="font-display text-[24px] font-semibold">₦45,000.00</strong>
            <span className="flex items-center gap-1 text-muted">
              <Plus size={12} /> Fund wallet
            </span>
          </div>
        </div>

        <div className="rounded-md border border-line p-4">
          <p className="mb-2 flex items-center gap-2 text-[13px] font-semibold">
            <Wrench size={14} /> Upcoming bookings
          </p>
          {bookings.map(({ job, mechanic, date, status }) => (
            <div
              key={job}
              className="grid grid-cols-[auto_1fr_auto_80px] items-center gap-3 border-t border-line py-2.5"
            >
              <span className="grid size-7.5 place-items-center rounded-full bg-black font-bold text-white">
                {mechanic[0]}
              </span>
              <span>
                <b className="block">{job}</b>
                <small className="block text-[10px] text-muted">{mechanic}</small>
              </span>
              <span>{date}</span>
              <span
                className={cn(
                  'justify-self-start rounded-full px-[9px] py-[3px] font-semibold',
                  status === 'Confirmed' ? 'bg-black text-white' : 'bg-surface',
                )}
              >
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
