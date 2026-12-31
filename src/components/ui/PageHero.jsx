/** Dark opening band for inner pages. The transparent header floats over it. Children sit below the text. */
export default function PageHero({ title, text, children }) {
  return (
    <section className="bg-hero pt-[calc(var(--header-h)+64px)] pb-24 text-white to-760:pt-[calc(var(--header-h)+40px)] to-760:pb-16">
      <div className="page flex animate-[rise_0.8s_var(--ease-soft)_both] flex-col items-center text-center">
        <h1 className="mb-6 max-w-[760px] text-[clamp(36px,5vw,56px)] leading-[1.12] font-bold tracking-[-0.02em]">
          {title}
        </h1>
        {text && <p className="max-w-[600px] text-[18px] leading-[1.6] text-white/92 to-760:text-[16px]">{text}</p>}
        {children && <div className="mt-9 flex w-full flex-col items-center">{children}</div>}
      </div>
    </section>
  )
}
