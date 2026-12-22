import { GitPullRequest, Check, Terminal, Bot, GitBranch } from 'lucide-react'

export default function Cover({ id }: { id: number }) {
  if (id === 13)
    return (
      <div aria-hidden="true" className="cover repair">
        <div className="terminal">
          <div>
            <Terminal /> repairbot <span>● ● ●</span>
          </div>
          <p>
            <GitBranch /> fix/session-timeout
          </p>
          <p>
            <GitPullRequest /> Pull request opened
          </p>
          <p>
            <Bot /> Independent review
          </p>
          <p>
            <Check /> All checks passed
          </p>
        </div>
      </div>
    )
  if (id === 3)
    return (
      <div aria-hidden="true" className="cover plan">
        <div className="timeline">
          <strong>◩ &nbsp;PlanForge</strong>
          <div>Mon Tue Wed Thu Fri Sat</div>
          <span>Research</span>
          <span>Design</span>
          <span>Build</span>
          <span>Test</span>
        </div>
      </div>
    )
  return (
    <div aria-hidden="true" className="cover silicon">
      <svg viewBox="-180 -108 360 216" width="100%" height="100%">
        <g transform="scale(1 .64) rotate(-35)">
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={'rotate(' + deg + ')'}>
              {Array.from({ length: 16 }, (_, i) => (
                <g key={i} transform={'translate(' + (i * 9 - 67.5) + ' 0)'}>
                  <path
                    d={
                      'M0 68v' +
                      (20 + (i % 4) * 6) +
                      'l' +
                      (i - 8) * 6 +
                      ' 40v130'
                    }
                    stroke="#fff9"
                    strokeWidth="1.6"
                    fill="none"
                  />
                  <path d="M0 68v17" stroke="#384638" strokeWidth="5" />
                  <path d="M0 68v15" stroke="#f3fff2" strokeWidth="3" />
                </g>
              ))}
            </g>
          ))}
          <rect
            x="-82"
            y="-65"
            width="150"
            height="150"
            rx="7"
            fill="#16271f"
          />
          <rect
            x="-76"
            y="-75"
            width="150"
            height="150"
            rx="7"
            fill="#34413e"
            stroke="#63716a"
            strokeWidth="3"
          />
          <rect
            x="-62"
            y="-61"
            width="122"
            height="122"
            rx="3"
            fill="#212b29"
            stroke="#121d19"
          />
          <circle cx="-49" cy="-49" r="4" fill="#d6ffb2" />
          <text x="-45" y="4" fill="white" fontSize="22" fontWeight="bold">
            SKY130
          </text>
          <text
            x="-44"
            y="24"
            fill="#baf4ae"
            fontSize="12"
            fontFamily="monospace"
          >
            MAC / 8×8
          </text>
        </g>
      </svg>
    </div>
  )
}
