import { Bell, CalendarCheck, Car, History, LayoutDashboard, Plus, Search, Users, Wallet, Wrench } from 'lucide-react'
import { LogoMark } from '@/components/ui'
import { cn } from '@/utils/cn'
import './DashboardMock.css'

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
    <div className="dashboard-mock" aria-hidden="true">
      <aside className="dashboard-mock__sidebar">
        <p className="dashboard-mock__brand">
          <LogoMark size={18} /> Autowave
        </p>
        <ul>
          {navItems.map(({ label, icon: Icon, active }) => (
            <li key={label} className={cn(active && 'is-active')}>
              <Icon size={14} /> {label}
            </li>
          ))}
        </ul>
      </aside>

      <div className="dashboard-mock__main">
        <div className="dashboard-mock__topbar">
          <strong>Home</strong>
          <span>
            <Search size={14} /> <Bell size={14} />
          </span>
        </div>

        <div className="dashboard-mock__cards">
          <div className="dashboard-mock__card">
            <p>Vehicle health</p>
            <strong>
              82<small>/100</small>
            </strong>
            <span>Toyota Corolla · 2016</span>
          </div>
          <div className="dashboard-mock__card">
            <p>Wallet balance</p>
            <strong>₦45,000.00</strong>
            <span>
              <Plus size={12} /> Fund wallet
            </span>
          </div>
        </div>

        <div className="dashboard-mock__table">
          <p className="dashboard-mock__table-title">
            <Wrench size={14} /> Upcoming bookings
          </p>
          {bookings.map(({ job, mechanic, date, status }) => (
            <div key={job} className="dashboard-mock__row">
              <span className="dashboard-mock__avatar">{mechanic[0]}</span>
              <span>
                <b>{job}</b>
                <small>{mechanic}</small>
              </span>
              <span>{date}</span>
              <span className={cn('dashboard-mock__status', status === 'Confirmed' && 'is-solid')}>{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
