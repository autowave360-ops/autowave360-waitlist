import { cn } from '@/utils/cn'

/** Device mockup. Pass any screen as children. */
export default function PhoneFrame({ label, className, children }) {
  return (
    <div
      className={cn(
        'aspect-[9/18.5] w-[min(300px,100%)] rounded-[44px] bg-black p-2.5 [box-shadow:var(--shadow-lg),inset_0_0_0_2px_#2b2b2b]',
        className,
      )}
      role="img"
      aria-label={label}
    >
      <div className="relative h-full overflow-hidden rounded-[34px] bg-white text-[13px]">
        <span
          className="absolute top-2.5 left-1/2 z-3 -ml-[42px] h-[22px] w-[84px] rounded-full bg-black"
          aria-hidden="true"
        />
        {children}
      </div>
    </div>
  )
}
