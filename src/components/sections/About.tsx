import ScrollReveal from '../ScrollReveal'
import Timeline from '../ui/Timeline'
import Pill from '../ui/Pill'
import { SKILL_GROUPS, EXPERIENCE, EDUCATION, LANGUAGES } from '../../content'

const LINE_COUNT = 32

export default function About() {
  return (
    <section id="about" className="px-6 pt-12 pb-16 lg:px-12 lg:pt-16 lg:pb-22">
      <ScrollReveal className="mx-auto max-w-5xl">
        <h2 className="text-right font-display text-6xl text-white sm:text-7xl lg:text-8xl">About.</h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1} className="mx-auto mt-10 max-w-5xl">
        <div className="flex gap-4 rounded-[20px] bg-linear-to-br from-[#7f7f7f] to-[#3d3d3d] p-4 shadow-inner sm:gap-6 sm:p-8 lg:p-12">
          <div aria-hidden="true" className="hidden shrink-0 flex-col font-mono text-lg text-accent sm:flex">
            {Array.from({ length: LINE_COUNT }, (_, i) => (
              <span key={i} className="leading-[1.9]">
                {i + 1}
              </span>
            ))}
          </div>

          <div className="font-mono text-base leading-[1.9] text-white sm:text-lg lg:text-xl">
            <p>Hey everyone,</p>
            <p className="mt-6">
              I&apos;m a Front-End Developer with hands-on experience building dynamic, responsive websites with
              React.js and modern JavaScript. I&apos;m currently completing a degree in Cyber Security at Yerevan
              State University, which brings a strong understanding of secure coding practices to my front-end
              work.
            </p>
            <p className="mt-6">
              I&apos;ve collaborated closely with back-end developers and coordinated tasks through Bitrix24 and
              Notion, and I&apos;m comfortable working in cross-functional teams to deliver production-ready,
              standards-compliant interfaces.
            </p>
            <p className="mt-6">Keep scrolling to check out my skills!</p>
            {SKILL_GROUPS.map((group) => (
              <p key={group.label} className="mt-6">
                {group.label}:
                <br />[ {group.skills.join(', ')} ]
              </p>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.15} className="mx-auto mt-20 max-w-5xl lg:mt-28">
        <h2 className="text-right font-display text-6xl text-white sm:text-7xl lg:text-8xl">Experience.</h2>
        <div className="mt-10">
          <Timeline items={EXPERIENCE} />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.2} className="mx-auto mt-20 max-w-5xl lg:mt-28">
        <h2 className="text-right font-display text-6xl text-white sm:text-7xl lg:text-8xl">Education.</h2>
        <div className="mt-10">
          <Timeline items={EDUCATION} />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.25} className="mx-auto mt-20 max-w-5xl lg:mt-28">
        <h2 className="text-right font-display text-6xl text-white sm:text-7xl lg:text-8xl">Skills.</h2>
        <div className="mt-10 flex flex-col gap-8">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="font-sans text-lg text-white sm:text-xl">{group.label}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <Pill key={skill} variant="tag">
                    {skill}
                  </Pill>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.3} className="mx-auto mt-20 max-w-5xl lg:mt-28">
        <h2 className="text-right font-display text-6xl text-white sm:text-7xl lg:text-8xl">Languages.</h2>
        <div className="mt-10 flex flex-wrap gap-3">
          {LANGUAGES.map((item) => (
            <Pill key={item.language} variant="tag">
              {item.language} · {item.level}
            </Pill>
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
