import Link from 'next/link'
import LeadForm, { type LeadField } from '@/components/forms/LeadForm'
import CheckConfirm from './CheckConfirm'
import DownloadLink from './DownloadLink'
import styles from './Campaign.module.css'

const FIELDS: LeadField[] = [
  { name: 'firstName', label: 'First name', autoComplete: 'given-name', required: true, half: true },
  { name: 'lastName', label: 'Last name', autoComplete: 'family-name', required: true, half: true },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', required: true },
  { name: 'company', label: 'Company', autoComplete: 'organization', required: true },
]

/** The Baseline Ready checklist form: four fields, then the download. Used on the hub and /baseline-ready. */
export default function ChecklistForm({ location }: { location: string }) {
  return (
    <LeadForm
      form="checklist"
      fields={FIELDS}
      submitLabel="Get the checklist"
      event="Checklist Form Submitted"
      location={location}
      success={
        <div className={styles.success}>
          <CheckConfirm />
          <p className={`fg-h3 ${styles.successTitle}`}>Your checklist is ready.</p>
          <p className="fg-body">Ten questions on one page. Work through it with your team and score one point for every “yes, and I can show it”.</p>
          <div className="fg-btn-row">
            <DownloadLink location={location} className="fg-btn fg-btn-primary">
              Download the checklist (PDF) <span aria-hidden="true">↓</span>
            </DownloadLink>
          </div>
          <p className="fg-body-sm">
            Start with episode 1: <Link className="fg-link" href="/blog/cbn-baseline-standards-automated-aml">what the Standards require, and by when</Link>.
          </p>
        </div>
      }
    />
  )
}
