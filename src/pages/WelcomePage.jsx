import { HugeiconsIcon } from "@hugeicons/react"
import {
  BookOpen01Icon,
  PenTool01Icon,
  Link01Icon,
  MagicWand01Icon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons"

const resources = [
  {
    icon: BookOpen01Icon,
    title: "Storybook",
    description: "Browse all available components in our design system",
    href: "#",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: PenTool01Icon,
    title: "Figma Library",
    description: "View all components in Figma before building in code",
    href: "#",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Link01Icon,
    title: "Code Connect Guides",
    description: "Learn how to use Figma links with Claude for faster prototyping",
    href: "#",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: MagicWand01Icon,
    title: "Claude Skills",
    description: "Custom skills to help you create new pages and experimental builds",
    href: "#",
    color: "bg-emerald-50 text-emerald-600",
  },
]

export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-full px-8 py-16">
      <div className="w-full max-w-2xl">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold text-gray-900 mb-3">
            Welcome to Design Playground
          </h1>
          <p className="text-base text-gray-500 leading-relaxed">
            You're all set! You can start prototyping now. Feel free to remove everything on this
            page and start fresh.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {resources.map(({ icon, title, description, href, color }) => (
            <a
              key={title}
              href={href}
              className="group flex flex-col gap-3 p-5 bg-white border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-sm transition-all duration-150"
            >
              <div className="flex items-start justify-between">
                <div className={`flex items-center justify-center w-9 h-9 rounded-lg ${color}`}>
                  <HugeiconsIcon icon={icon} size={16} />
                </div>
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  size={16}
                  className="text-gray-300 group-hover:text-gray-500 transition-colors"
                />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
