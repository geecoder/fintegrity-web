import type { ReactNode } from 'react'
import Link from 'next/link'
import Section from '@/components/ui/Section'
import styles from './product.module.css'

interface ExaminerQuestionProps {
  index: string
  episode: string
  question: string
  children: ReactNode
  article: { href: string; title: string }
  surface?: 'white' | 'ledger'
  label?: string
}

/** The question an examiner or sponsor bank could ask, lifted from the matching Baseline Ready episode. */
export default function ExaminerQuestion({ index, episode, question, children, article, surface = 'white', label = 'The question an examiner asks' }: ExaminerQuestionProps) {
  return (
    <Section surface={surface} index={index} label={label}>
      <div className={styles.question}>
        <blockquote className={styles.quote}>
          <p>{question}</p>
          <footer className="fg-label">Baseline Ready · Episode {episode}</footer>
        </blockquote>
        <div className={styles.questionBody}>
          {children}
          <Link href={article.href} className="fg-arrow-link">{article.title} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </Section>
  )
}
