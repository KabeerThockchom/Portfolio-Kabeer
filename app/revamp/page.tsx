import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowUp, ArrowUpRight, Plus } from 'lucide-react'
import {
  BLOG_POSTS,
  EMAIL,
  PROJECTS,
  RESUME_PDF_DOWNLOAD,
  SOCIAL_LINKS,
  WORK_EXPERIENCE,
} from '../data'
import Hero from './Hero'
import styles from './revamp.module.css'

export const metadata: Metadata = {
  title: 'Kabeer Thockchom • Field Engineering at Databricks',
  robots: { index: false, follow: false },
}

const arrow = <ArrowUpRight size={18} aria-hidden />

export default function Revamp() {
  return (
    <main className={styles.page} id="top">
      <Hero resume={RESUME_PDF_DOWNLOAD} />
      <div className={styles.sections}>
        <section id="about">
          <h2>About</h2>
          <div className={styles.bio}>
            <p>
              I’m Kabeer, a solutions architect on the Field Engineering team at
              Databricks in San Francisco.
            </p>
            <p>
              I work with retail, travel and hospitality teams. Some days that
              means moving a data warehouse. Other days it means building a
              simulation to see how a store would handle a rush of orders.
            </p>
            <p>
              Before Databricks, I built tools at EY that helped call center
              agents find answers while they were on the phone. Outside work,
              you’ll usually find me on a soccer field or a snowboard.
            </p>
          </div>
        </section>
        <section id="projects">
          <h2>Projects</h2>
          <div>
            {PROJECTS.map((project, i) => {
              const links = new Map<string, string>()
              if (project.link) links.set(project.link, 'View project')
              if (project.video) links.set(project.video, 'Watch demo')
              if (project.githubUrl) links.set(project.githubUrl, 'GitHub')
              if (project.interactiveDemoUrl)
                links.set(project.interactiveDemoUrl, 'Try demo')
              return (
                <details key={project.id} className={styles.item}>
                  <summary>
                    <span className={styles.index}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {project.name}
                    <Plus size={23} aria-hidden />
                  </summary>
                  <div className={styles.detail}>
                    <p>{project.description}</p>
                    <div className={styles.links}>
                      {Array.from(links, ([url, label]) => (
                        <a key={url} href={url}>
                          {label} {arrow}
                        </a>
                      ))}
                    </div>
                  </div>
                </details>
              )
            })}
          </div>
        </section>
        <section id="experience">
          <h2>Experience</h2>
          <div>
            {WORK_EXPERIENCE.map((job) => (
              <div key={job.id} className={styles.job}>
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.title}</p>
                </div>
                <span>
                  {job.start} – {job.end}
                </span>
              </div>
            ))}
          </div>
        </section>
        <section id="blog">
          <h2>Blog</h2>
          <div>
            {BLOG_POSTS.map((post) => (
              <a key={post.uid} href={post.link} className={styles.article}>
                {post.title} {arrow}
              </a>
            ))}
          </div>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <div>
            <a className={styles.email} href={`mailto:${EMAIL}`}>
              {EMAIL} {arrow}
            </a>
            <div className={styles.links}>
              {SOCIAL_LINKS.map((link) => (
                <a key={link.link} href={link.link}>
                  {link.label} {arrow}
                </a>
              ))}
              <a href={RESUME_PDF_DOWNLOAD}>Resume {arrow}</a>
            </div>
          </div>
        </section>
        <footer>
          <Link href="/" prefetch={false}>
            Original portfolio {arrow}
          </Link>
          <a href="#top">
            Back to top <ArrowUp size={16} aria-hidden />
          </a>
        </footer>
      </div>
    </main>
  )
}
