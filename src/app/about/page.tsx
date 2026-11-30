import { CodePath, DocsNav, DocsSection, DocsShell } from '@/components/site/docs/docs-ui'
import { DATA_FLOW, DOCS_HOW, FLOW_STEPS } from '@/content/template-docs'

export default function AboutPage() {
  const t = DOCS_HOW

  return (
    <DocsShell
      eyebrow={t.eyebrow}
      title={t.title}
      description={t.description}
      nav={
        <DocsNav
          active='how'
          overviewLabel={t.navOverview}
          howLabel={t.navHow}
        />
      }
    >
      <DocsSection title={t.requestTitle}>
        <p className='text-sm text-muted-foreground'>{t.requestIntro}</p>
        <ol className='space-y-3'>
          {FLOW_STEPS.map((step, index) => (
            <li
              key={step.file}
              className='flex gap-3 rounded-lg border border-border px-4 py-3'
            >
              <span className='font-mono text-xs text-muted-foreground'>
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className='space-y-1'>
                <CodePath>{step.file}</CodePath>
                <p className='text-sm text-muted-foreground'>{step.purpose}</p>
              </div>
            </li>
          ))}
        </ol>
      </DocsSection>

      <DocsSection title={t.dataTitle}>
        <p className='text-sm text-muted-foreground'>{t.dataIntro}</p>
        <ol className='space-y-3'>
          {DATA_FLOW.map((item, index) => (
            <li
              key={item.layer}
              className='flex gap-3 rounded-lg border border-border px-4 py-3'
            >
              <span className='font-mono text-xs text-muted-foreground'>
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className='space-y-1'>
                <CodePath>{item.layer}</CodePath>
                <p className='text-sm text-muted-foreground'>{item.purpose}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className='text-sm text-muted-foreground'>
          {t.dataExampleBefore} <CodePath>tourService.getTours()</CodePath> {t.dataExampleAfter}
        </p>
      </DocsSection>

      <DocsSection title={t.providersTitle}>
        <ul className='space-y-3 text-sm leading-relaxed text-muted-foreground'>
          {t.providers.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </DocsSection>

      <DocsSection title={t.addPageTitle}>
        <ol className='list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground'>
          {t.addSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </DocsSection>
    </DocsShell>
  )
}
