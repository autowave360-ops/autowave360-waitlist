// Joins truthy class names: cn('btn', isActive && 'btn--active')
export const cn = (...classes) => classes.filter(Boolean).join(' ')
