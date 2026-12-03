'use client'
import { motion } from 'motion/react'
import {
  XIcon,
  BriefcaseIcon,
  CodeIcon,
  FileTextIcon,
  MailIcon,
  HeartIcon,
  DownloadIcon,
  MessageSquareIcon,
  UserIcon,
  ExternalLinkIcon,
  GithubIcon,
  AwardIcon,
  SparklesIcon,
} from 'lucide-react'
import {
  EverydayImpeccableCardPreview,
  EverydayImpeccableModal,
} from '@/components/everyday-impeccable/EverydayImpeccableLab'
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogClose,
  MorphingDialogContainer,
} from '@/components/ui/morphing-dialog'
import Link from 'next/link'
import { useState } from 'react'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { ContactForm } from '@/components/ui/contact-form'
import {
  PROJECTS,
  WORK_EXPERIENCE,
  BLOG_POSTS,
  EDUCATION,
  SKILLS,
  RECOGNITION,
  RESUME_PDF_DOWNLOAD,
  RESUME_PDF_PREVIEW,
} from './data'
import { RichText } from '@/components/ui/rich-text'

type TabType =
  | 'about'
  | 'projects'
  | 'experience'
  | 'blog'
  | 'resume'
  | 'contact'

const VARIANTS_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const VARIANTS_SECTION = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const TRANSITION_SECTION = {
  duration: 0.3,
}

type ProjectVideoProps = {
  src: string
}

function ProjectVideo({ src }: ProjectVideoProps) {
  const getEmbedUrl = (url: string) => {
    if (url.includes('drive.google.com')) {
      const match =
        url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
        url.match(/id=([a-zA-Z0-9_-]+)/)
      if (match) {
        return `https://drive.google.com/file/d/${match[1]}/preview`
      }
    }
    if (url.includes('loom.com')) {
      const match = url.match(/loom\.com\/share\/([a-zA-Z0-9_-]+)/)
      if (match) {
        return `https://www.loom.com/embed/${match[1]}`
      }
    }
    return url
  }

  const isEmbeddable =
    src.includes('drive.google.com') || src.includes('loom.com')
  const embedUrl = getEmbedUrl(src)

  return (
    <MorphingDialog
      transition={{
        type: 'spring',
        bounce: 0,
        duration: 0.3,
      }}
    >
      <MorphingDialogTrigger>
        {isEmbeddable ? (
          <iframe
            src={embedUrl}
            className="aspect-video w-full cursor-zoom-in rounded-xl"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video
            src={src}
            autoPlay
            loop
            muted
            className="aspect-video w-full cursor-zoom-in rounded-xl"
          />
        )}
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent className="relative aspect-video rounded-2xl bg-zinc-50 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950 dark:ring-zinc-800/50">
          {isEmbeddable ? (
            <iframe
              src={embedUrl}
              className="aspect-video h-[50vh] w-full rounded-xl md:h-[70vh]"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={src}
              autoPlay
              loop
              muted
              className="aspect-video h-[50vh] w-full rounded-xl md:h-[70vh]"
            />
          )}
        </MorphingDialogContent>
        <MorphingDialogClose
          className="fixed top-6 right-6 h-fit w-fit rounded-full bg-white p-1"
          variants={{
            initial: { opacity: 0 },
            animate: {
              opacity: 1,
              transition: { delay: 0.3, duration: 0.1 },
            },
            exit: { opacity: 0, transition: { duration: 0 } },
          }}
        >
          <XIcon className="h-5 w-5 text-zinc-500" />
        </MorphingDialogClose>
      </MorphingDialogContainer>
    </MorphingDialog>
  )
}

type Message = {
  role: 'user' | 'assistant'
  content: string
}

export default function Personal() {
  const [activeTab, setActiveTab] = useState<TabType>('about')
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showImpeccableLab, setShowImpeccableLab] = useState(false)

  const handleSendMessage = async (messageText?: string) => {
    const textToSend = messageText || input.trim()
    if (!textToSend || isLoading) return

    const userMessage: Message = { role: 'user', content: textToSend }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend }),
      })

      const data = await response.json()
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.response || 'Sorry, I could not generate a response.',
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch {
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, there was an error processing your message.',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <motion.div
      className="flex h-full flex-col"
      variants={VARIANTS_CONTAINER}
      initial="hidden"
      animate="visible"
    >
      {/* Tabs Navigation */}
      <motion.div
        className="mb-3 flex justify-center overflow-x-auto"
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <div className="flex min-w-max rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800/70">
          <button
            className={`flex items-center rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all sm:text-sm ${activeTab === 'about' ? 'bg-white text-zinc-900 shadow dark:bg-zinc-700 dark:text-zinc-100' : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'}`}
            onClick={() => setActiveTab('about')}
          >
            <CodeIcon className="mr-1 h-3 w-3 sm:mr-1.5 sm:h-3.5 sm:w-3.5" />{' '}
            <span className="xs:inline hidden">About</span>
            <span className="xs:hidden">About</span>
          </button>
          <button
            className={`flex items-center rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all sm:text-sm ${activeTab === 'projects' ? 'bg-white text-zinc-900 shadow dark:bg-zinc-700 dark:text-zinc-100' : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'}`}
            onClick={() => setActiveTab('projects')}
          >
            <CodeIcon className="mr-1 h-3 w-3 sm:mr-1.5 sm:h-3.5 sm:w-3.5" />{' '}
            Projects
          </button>
          <button
            className={`flex items-center rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all sm:text-sm ${activeTab === 'experience' ? 'bg-white text-zinc-900 shadow dark:bg-zinc-700 dark:text-zinc-100' : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'}`}
            onClick={() => setActiveTab('experience')}
          >
            <BriefcaseIcon className="mr-1 h-3 w-3 sm:mr-1.5 sm:h-3.5 sm:w-3.5" />{' '}
            Experience
          </button>
          <button
            className={`flex items-center rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all sm:text-sm ${activeTab === 'blog' ? 'bg-white text-zinc-900 shadow dark:bg-zinc-700 dark:text-zinc-100' : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'}`}
            onClick={() => setActiveTab('blog')}
          >
            <FileTextIcon className="mr-1 h-3 w-3 sm:mr-1.5 sm:h-3.5 sm:w-3.5" />{' '}
            Blog
          </button>
          <button
            className={`flex items-center rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all sm:text-sm ${activeTab === 'resume' ? 'bg-white text-zinc-900 shadow dark:bg-zinc-700 dark:text-zinc-100' : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'}`}
            onClick={() => setActiveTab('resume')}
          >
            <UserIcon className="mr-1 h-3 w-3 sm:mr-1.5 sm:h-3.5 sm:w-3.5" />{' '}
            Resume
          </button>
          <button
            className={`flex items-center rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all sm:text-sm ${activeTab === 'contact' ? 'bg-white text-zinc-900 shadow dark:bg-zinc-700 dark:text-zinc-100' : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'}`}
            onClick={() => setActiveTab('contact')}
          >
            <MailIcon className="mr-1 h-3 w-3 sm:mr-1.5 sm:h-3.5 sm:w-3.5" />{' '}
            Contact
          </button>
        </div>
      </motion.div>

      {/* Tab Content */}
      <motion.div
        className="flex-1 overflow-hidden rounded-xl bg-white/88 p-4 ring-1 ring-zinc-200/70 backdrop-blur-md sm:p-6 dark:bg-zinc-950/88 dark:ring-zinc-800/70"
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
        style={{ height: 'calc(100vh - 160px)' }}
      >
        {/* About Tab */}
        {activeTab === 'about' && (
          <div className="h-full overflow-auto pr-1">
            <div className="mx-auto max-w-3xl space-y-6 py-2">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                  About
                </h3>
                <p className="text-sm leading-relaxed text-zinc-700 italic dark:text-zinc-300">
                  “My mission is to bridge the gap between cutting-edge AI
                  technology and practical business solutions, creating products
                  that not only showcase technical excellence but genuinely
                  solve real-world problems.”
                </p>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  I&apos;m part of the{' '}
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    Field Engineering
                  </strong>{' '}
                  team at{' '}
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    Databricks
                  </strong>
                  , covering{' '}
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    21+ greenfield Fortune 500
                  </strong>{' '}
                  retail, travel, and hospitality accounts (achieving{' '}
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    165% of consumption quota
                  </strong>{' '}
                  and{' '}
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    140% of AL quota
                  </strong>{' '}
                  in FY26). I run C-suite discovery, architect Lakehouse
                  migrations off Snowflake, BigQuery, Domo, Power BI, and AS400,
                  and ship live multi-agent demos that convert pre-discovery
                  into committed POCs in weeks.
                </p>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Hands-on builder of multi-agent platforms, LLM demos, and RAG
                  architectures shipped to{' '}
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    10+ Fortune 500 customers
                  </strong>
                  — blending AI platform engineering at EY, startup founding,
                  and stage presence (
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    NVIDIA GTC 2025 speaker
                  </strong>
                  ).
                </p>
              </div>

              {/* Passions & Interests */}
              <div className="border-t border-zinc-200/70 pt-4 dark:border-zinc-800">
                <h4 className="mb-2 flex items-center text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  <HeartIcon className="mr-2 h-4 w-4 text-rose-500" />
                  Passions &amp; Interests
                </h4>

                <div className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                  <p>
                    Fascinated by the intersection of AI, business, and
                    human-centered design.
                  </p>
                  <p>
                    Outside of work, I&apos;m a dog lover, tea enthusiast, and
                    avid hiker.
                  </p>
                  <p>
                    I believe in building technology that enhances human
                    capabilities rather than replacing them.
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    'AI/ML',
                    'Economics',
                    'Product Dev / Mgmt',
                    'Dogs',
                    'Tea',
                    'Hiking',
                    'Movies',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="h-full overflow-auto pr-1">
            <div className="mb-4 flex items-baseline justify-between">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                Selected Projects
              </h3>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                {PROJECTS.length} projects · click Details for full architecture
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-white p-4 shadow-2xs transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-950/90 dark:hover:border-zinc-700"
                >
                  <div>
                    {/* Media slot ONLY for real interactive preview or demo video */}
                    {project.id === 'project-everyday-impeccable' && (
                      <div className="mb-3">
                        <EverydayImpeccableCardPreview
                          onOpenLab={() => setShowImpeccableLab(true)}
                        />
                      </div>
                    )}
                    {project.video && (
                      <div className="mb-3 overflow-hidden rounded-lg ring-1 ring-zinc-200/60 dark:ring-zinc-800">
                        <ProjectVideo src={project.video} />
                      </div>
                    )}

                    {/* Title + GitHub */}
                    <div className="flex items-start justify-between gap-2">
                      {project.link.startsWith('/') ? (
                        <Link
                          className="group inline-flex items-center gap-1 text-sm font-semibold text-zinc-900 transition-colors hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                          href={project.link}
                        >
                          {project.name}
                          <ExternalLinkIcon className="h-3 w-3 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                        </Link>
                      ) : (
                        <a
                          className="group inline-flex items-center gap-1 text-sm font-semibold text-zinc-900 transition-colors hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {project.name}
                          <ExternalLinkIcon className="h-3 w-3 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} on GitHub`}
                          className="shrink-0 text-zinc-400 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                      )}
                    </div>

                    {/* Single Compact Metric Line (no duplicated boxes) */}
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] font-medium text-blue-600 dark:text-blue-400">
                      {project.headlineMetrics.map((m, idx) => (
                        <span key={m.label} className="inline-flex items-center gap-2">
                          <span>
                            {m.value}{' '}
                            <span className="font-sans font-normal text-zinc-500 dark:text-zinc-400">
                              {m.label}
                            </span>
                          </span>
                          {idx < project.headlineMetrics.length - 1 && (
                            <span className="text-zinc-300 dark:text-zinc-700">·</span>
                          )}
                        </span>
                      ))}
                    </div>

                    {/* Single Concise Description */}
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  {/* Quiet Footer: top 3 tags + Details modal */}
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-zinc-100 pt-2.5 dark:border-zinc-800/80">
                    <div className="flex flex-wrap gap-1">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <MorphingDialog
                      transition={{
                        type: 'spring',
                        bounce: 0,
                        duration: 0.3,
                      }}
                    >
                      <MorphingDialogTrigger className="shrink-0 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                        Details →
                      </MorphingDialogTrigger>
                      <MorphingDialogContainer>
                        <MorphingDialogContent className="relative max-w-2xl rounded-2xl bg-white p-6 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950 dark:ring-zinc-800/50">
                          <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                              {project.name}
                            </h3>
                            <ul className="space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                              {project.bullets.map((b, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                                  <span>
                                    <RichText text={b} />
                                  </span>
                                </li>
                              ))}
                            </ul>
                            <div>
                              <h4 className="mb-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                                Tech Stack
                              </h4>
                              <div className="flex flex-wrap gap-1.5">
                                {project.techStack.map((tech, index) => (
                                  <span
                                    key={index}
                                    className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {project.id === 'project-everyday-impeccable' && (
                                <button
                                  type="button"
                                  onClick={() => setShowImpeccableLab(true)}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                                >
                                  <SparklesIcon className="h-3.5 w-3.5" />
                                  Try Interactive Lab
                                </button>
                              )}
                              <a
                                href={project.link}
                                target={project.link.startsWith('/') ? undefined : '_blank'}
                                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
                              >
                                {project.link.startsWith('/')
                                  ? 'Open Full Showcase'
                                  : 'View Project'}
                                <ExternalLinkIcon className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          </div>
                        </MorphingDialogContent>
                        <MorphingDialogClose
                          className="fixed top-6 right-6 h-fit w-fit rounded-full bg-white p-2 ring-1 shadow-lg ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
                          variants={{
                            initial: { opacity: 0 },
                            animate: {
                              opacity: 1,
                              transition: { delay: 0.3, duration: 0.1 },
                            },
                            exit: { opacity: 0, transition: { duration: 0 } },
                          }}
                        >
                          <XIcon className="h-5 w-5 text-zinc-500" />
                        </MorphingDialogClose>
                      </MorphingDialogContainer>
                    </MorphingDialog>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience Tab */}
        {activeTab === 'experience' && (
          <div className="h-full overflow-auto pt-1 pr-1 pb-1">
            <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
              {/* Work Experience Section */}
              <div className="xl:col-span-2">
                <h3 className="mb-2 text-base font-medium">Work Experience</h3>
                <div className="space-y-3">
                  {WORK_EXPERIENCE.map((job) => (
                    <motion.div
                      key={job.id}
                      className="relative overflow-hidden rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="mb-1 flex flex-col justify-between space-y-1 sm:flex-row sm:items-center sm:space-y-0">
                        <div className="flex items-start gap-3">
                          {job.logo && (
                            <span className="mt-0.5 flex h-9 shrink-0 items-center justify-center rounded-md bg-white px-2 ring-1 ring-zinc-200/60 dark:bg-white/95 dark:ring-zinc-800">
                              <img
                                src={job.logo}
                                alt={`${job.company} logo`}
                                className="h-5 w-auto max-w-[80px] object-contain"
                              />
                            </span>
                          )}
                          <div>
                            <h4 className="font-medium text-zinc-900 dark:text-zinc-100">
                              {job.title}
                            </h4>
                            <div className="flex flex-col sm:flex-row sm:items-center">
                              <a
                                href={job.link}
                                target="_blank"
                                className="group inline-flex cursor-pointer items-center gap-1 text-sm text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                              >
                                {job.company}
                                <ExternalLinkIcon className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                              </a>
                              <span className="hidden text-zinc-400 sm:mx-2 sm:inline">
                                &middot;
                              </span>
                              <span className="text-sm text-zinc-500 dark:text-zinc-500">
                                {job.location}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="shrink-0 text-sm font-light text-zinc-500 dark:text-zinc-400">
                          {job.start} - {job.end}
                        </div>
                      </div>

                      <ul className="mt-2.5 space-y-1.5 text-xs">
                        {job.accomplishments.map((accomplishment, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                            <span className="leading-relaxed text-zinc-600 dark:text-zinc-300">
                              <RichText text={accomplishment} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Education and Skills Column */}
              <div className="space-y-3">
                {/* Education Section */}
                <div>
                  <h3 className="mb-2 text-base font-medium">Education</h3>
                  <div className="space-y-3">
                    {EDUCATION.map((edu) => (
                      <motion.div
                        key={edu.id}
                        className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="mb-1 flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2">
                            {edu.logo && (
                              <span className="mt-0.5 flex h-8 shrink-0 items-center justify-center rounded-md bg-white px-1.5 ring-1 ring-zinc-200/60 dark:bg-white/95 dark:ring-zinc-800">
                                <img
                                  src={edu.logo}
                                  alt={`${edu.school} logo`}
                                  className="h-5 w-auto max-w-[64px] object-contain"
                                />
                              </span>
                            )}
                            <h4 className="font-medium text-zinc-900 dark:text-zinc-100">
                              {edu.school}
                            </h4>
                          </div>
                          <div className="shrink-0 text-xs text-zinc-500">
                            {edu.start} - {edu.end}
                          </div>
                        </div>
                        <div className="text-sm text-zinc-700 dark:text-zinc-300">
                          {edu.degree}
                        </div>
                        <div className="text-xs text-zinc-500">
                          {edu.location}
                        </div>

                        {edu.focus && (
                          <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Focus:</span>{' '}
                            {edu.focus}
                          </div>
                        )}

                        {edu.coursework && edu.coursework.length > 0 && (
                          <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Coursework:</span>{' '}
                            {edu.coursework.join(', ')}
                          </div>
                        )}

                        {edu.gpa && (
                          <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">GPA:</span> {edu.gpa}
                          </div>
                        )}

                        {edu.minors && edu.minors.length > 0 && (
                          <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Minors:</span>{' '}
                            {edu.minors.join(', ')}
                          </div>
                        )}

                        {edu.honors && edu.honors.length > 0 && (
                          <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium">Honors:</span>{' '}
                            {edu.honors.join(', ')}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Skills Section */}
                <div>
                  <h3 className="mb-2 text-base font-medium">Skills</h3>
                  <div className="space-y-3">
                    {SKILLS.map((skillCategory, index) => (
                      <motion.div
                        key={index}
                        className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <h4 className="mb-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                          {skillCategory.category}
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {skillCategory.items.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs whitespace-nowrap text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Recognition Section */}
                <div>
                  <h3 className="mb-2 text-base font-medium">
                    Recognition & Speaking
                  </h3>
                  <div className="space-y-3">
                    {RECOGNITION.map((item, index) => (
                      <motion.div
                        key={item.id}
                        className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <div className="mb-1 flex items-start justify-between gap-2">
                          <h4 className="flex items-start gap-1.5 font-medium text-zinc-900 dark:text-zinc-100">
                            <AwardIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                            {item.title}
                          </h4>
                          <div className="shrink-0 text-xs text-zinc-500">
                            {item.date}
                          </div>
                        </div>
                        <div className="text-xs text-zinc-500">
                          {item.issuer}
                        </div>
                        {item.description && (
                          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                            {item.description}
                          </p>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blog Tab */}
        {activeTab === 'blog' && (
          <div className="h-full overflow-auto pt-1 pr-1 pb-1">
            <h3 className="mb-3 text-lg font-medium">Blog</h3>
            <div className="flex flex-col space-y-0">
              <AnimatedBackground
                enableHover
                className="h-full w-full rounded-lg bg-zinc-100 dark:bg-zinc-900/80"
                transition={{
                  type: 'spring',
                  bounce: 0,
                  duration: 0.2,
                }}
              >
                {BLOG_POSTS.map((post) => (
                  <Link
                    key={post.uid}
                    className="-mx-3 rounded-xl px-3 py-2"
                    href={post.link}
                    data-id={post.uid}
                  >
                    <div className="flex flex-col space-y-1">
                      <h4 className="text-sm font-normal dark:text-zinc-100">
                        {post.title}
                      </h4>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {post.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </AnimatedBackground>
            </div>
          </div>
        )}

        {/* Resume Tab */}
        {activeTab === 'resume' && (
          <div className="h-full overflow-auto pt-1 pr-1 pb-1">
            <h3 className="mb-3 text-lg font-medium">Resume</h3>
            <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-2">
              {/* PDF Viewer Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-medium">PDF Viewer</h4>
                  <a
                    href={RESUME_PDF_DOWNLOAD}
                    download="Kabeer_Thockchom_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-1.5 text-sm text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <DownloadIcon className="h-4 w-4" />
                    Download PDF
                  </a>
                </div>
                <div className="aspect-[3/4] w-full rounded-lg bg-zinc-50/40 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950/40 dark:ring-zinc-800/50">
                  <iframe
                    src={RESUME_PDF_PREVIEW}
                    className="h-full w-full rounded-lg"
                    allow="autoplay"
                  />
                </div>
              </div>

              {/* Chatbot Section */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MessageSquareIcon className="h-5 w-5" />
                  <h4 className="text-base font-medium">Chat with my Resume</h4>
                </div>
                <div className="flex h-full min-h-[400px] flex-col rounded-lg bg-zinc-50/40 p-4 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950/40 dark:ring-zinc-800/50">
                  <div className="flex flex-1 flex-col overflow-hidden">
                    {/* Chat Messages */}
                    <div className="flex-1 space-y-3 overflow-y-auto pr-2">
                      <div className="rounded-lg bg-zinc-100 p-3 dark:bg-zinc-800">
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          👋 Hi! I&apos;m an AI assistant that knows all about
                          Kabeer&apos;s background, experience, and skills. Ask
                          me anything about his resume!
                        </p>
                      </div>

                      {messages.map((message, index) => (
                        <div
                          key={index}
                          className={`rounded-lg p-3 ${
                            message.role === 'user'
                              ? 'ml-8 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                              : 'mr-8 bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                          }`}
                        >
                          <p className="text-sm whitespace-pre-wrap">
                            {message.content}
                          </p>
                        </div>
                      ))}

                      {isLoading && (
                        <div className="mr-8 rounded-lg bg-zinc-100 p-3 dark:bg-zinc-800">
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              <motion.div
                                className="h-2 w-2 rounded-full bg-zinc-400 dark:bg-zinc-500"
                                animate={{
                                  scale: [1, 1.2, 1],
                                  opacity: [0.5, 1, 0.5],
                                }}
                                transition={{
                                  duration: 1,
                                  repeat: Infinity,
                                  ease: 'easeInOut',
                                  delay: 0,
                                }}
                              />
                              <motion.div
                                className="h-2 w-2 rounded-full bg-zinc-400 dark:bg-zinc-500"
                                animate={{
                                  scale: [1, 1.2, 1],
                                  opacity: [0.5, 1, 0.5],
                                }}
                                transition={{
                                  duration: 1,
                                  repeat: Infinity,
                                  ease: 'easeInOut',
                                  delay: 0.2,
                                }}
                              />
                              <motion.div
                                className="h-2 w-2 rounded-full bg-zinc-400 dark:bg-zinc-500"
                                animate={{
                                  scale: [1, 1.2, 1],
                                  opacity: [0.5, 1, 0.5],
                                }}
                                transition={{
                                  duration: 1,
                                  repeat: Infinity,
                                  ease: 'easeInOut',
                                  delay: 0.4,
                                }}
                              />
                            </div>
                            <span className="text-xs text-zinc-500 dark:text-zinc-400">
                              Thinking...
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Chat Input */}
                    <div className="mt-4 flex-shrink-0 space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyDown={handleKeyDown}
                          placeholder="Ask about Kabeer's experience, skills, projects..."
                          disabled={isLoading}
                          className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm placeholder-zinc-500 focus:border-zinc-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-400 dark:focus:border-zinc-500"
                        />
                        <button
                          onClick={() => handleSendMessage()}
                          disabled={isLoading || !input.trim()}
                          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                        >
                          Send
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() =>
                            handleSendMessage("What's his experience at EY?")
                          }
                          disabled={isLoading}
                          className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600 transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                        >
                          What&apos;s his experience at EY?
                        </button>
                        <button
                          onClick={() =>
                            handleSendMessage('Tell me about his AI projects')
                          }
                          disabled={isLoading}
                          className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600 transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                        >
                          Tell me about his AI projects
                        </button>
                        <button
                          onClick={() =>
                            handleSendMessage('What are his technical skills?')
                          }
                          disabled={isLoading}
                          className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600 transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                        >
                          What are his technical skills?
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contact Tab */}
        {activeTab === 'contact' && (
          <div className="h-full overflow-auto pt-1 pr-1 pb-1">
            <h3 className="mb-3 text-lg font-medium">Contact Me</h3>
            <ContactForm />
          </div>
        )}
      </motion.div>

      <EverydayImpeccableModal
        open={showImpeccableLab}
        onClose={() => setShowImpeccableLab(false)}
      />
    </motion.div>
  )
}
