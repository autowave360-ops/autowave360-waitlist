import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { ChoiceGroup } from '@/components/form'
import { Button, PageHero, Section } from '@/components/ui'
import { useDocumentTitle } from '@/hooks'
import { contactPage, contactTopics } from '@/data/contact'
import { contactEmail } from '@/data/footer'
import { CONTACT_TOPIC_QUERY } from '@/router/paths'
import { emailLinks } from '@/utils/emailLinks'

const topicOptions = contactTopics.map(({ id, label, icon }) => ({ value: id, label, icon }))
const newTab = { target: '_blank', rel: 'noopener noreferrer' }
const HEADING = 'mb-5 text-[24px] font-semibold'

export default function Contact() {
  useDocumentTitle('Contact us')
  const [searchParams, setSearchParams] = useSearchParams()
  const topic = contactTopics.find(({ id }) => id === searchParams.get(CONTACT_TOPIC_QUERY)) ?? contactTopics[0]
  const links = emailLinks({ to: contactEmail, subject: topic.subject })

  const chooseTopic = (id) =>
    setSearchParams({ [CONTACT_TOPIC_QUERY]: id }, { replace: true, preventScrollReset: true })

  return (
    <>
      <PageHero {...contactPage.hero} />
      <Section>
        <div className="mx-auto grid max-w-[760px] gap-12">
          <div>
            <h2 className={HEADING}>{contactPage.topicLabel}</h2>
            <ChoiceGroup
              name="topic"
              label={contactPage.topicLabel}
              options={topicOptions}
              value={topic.id}
              onChange={chooseTopic}
            />
          </div>

          <div>
            <h2 className={HEADING}>{contactPage.sendLabel}</h2>
            <div className="flex flex-wrap gap-3 to-600:flex-col">
              <Button href={links.gmail} {...newTab}>
                Gmail <ArrowUpRight size={18} aria-hidden="true" />
              </Button>
              <Button href={links.outlook} {...newTab}>
                Outlook <ArrowUpRight size={18} aria-hidden="true" />
              </Button>
              <Button variant="outline" href={links.app}>
                <Mail size={18} aria-hidden="true" /> Email app on this device
              </Button>
            </div>
          </div>

          <div>
            <h2 className={HEADING}>{contactPage.addressLabel}</h2>
            <CopyAddress address={contactEmail} />
          </div>
        </div>
      </Section>
    </>
  )
}

const COPIED_RESET_MS = 2500

function CopyAddress({ address }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), COPIED_RESET_MS)
    } catch {
      // Clipboard access can be blocked by the browser; the address can still be selected by hand.
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line p-5">
      <span className="text-[20px] font-medium break-all select-all to-600:text-[17px]">{address}</span>
      <Button variant="secondary" size="sm" onClick={copy}>
        {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        <span role="status">{copied ? 'Copied' : 'Copy address'}</span>
      </Button>
    </div>
  )
}
