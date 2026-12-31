/** Links that open a new message with the address and subject filled in. */
export function emailLinks({ to, subject }) {
  const address = encodeURIComponent(to)
  const title = encodeURIComponent(subject)

  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${address}&su=${title}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${address}&subject=${title}`,
    app: `mailto:${to}?subject=${title}`,
  }
}
