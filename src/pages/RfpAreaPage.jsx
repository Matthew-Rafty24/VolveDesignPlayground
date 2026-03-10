import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Home01Icon,
  Bell,
  Task01Icon,
  ChevronDown,
  ChevronRight,
  Analytics,
  HelpCircleIcon,
  ThumbsUp,
  ThumbsDown,
  Cancel,
  History,
  Settings01Icon,
  FileText,
  Search01Icon,
  MoreHorizontalIcon,
  Layers,
  Globe,
  BarChart,
  MessageAdd01Icon,
  Close,
  Building01Icon,
  FolderLibraryIcon,
  PlusSignIcon,
  Star,
  PencilEdit01Icon,
} from "@hugeicons/core-free-icons"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

// ── Data ──────────────────────────────────────────────────────────────────────

const TABS = [
  { id: "overview", label: "Nye Veier AS" },
  { id: "activity", label: "Activity log" },
  { id: "files", label: "21 files" },
  { id: "settings", label: "Settings" },
  { id: "version-history", label: "Version history (v1.0 latest)" },
]

const AREAS_OF_CONCERN = [
  {
    id: 1,
    title: "Unclear overarching project objectives",
    body: "Key ambitions such as 'zero defects' and minimising changes are stated as high-level goals without being translated into measurable, enforceable success criteria for the project as a whole. This weakens the developer's ability to monitor performance, follow up deviations, and apply contractual sanctions. May reduce effectiveness of project governance and performance management.",
  },
  {
    id: 2,
    title: "Ambiguous tenant interface responsibilities",
    body: "Provisions governing tenant access prior to takeover require the contractor to provide access without entitlement to time extension or compensation, but do not clearly define responsibility for coordination, protection works, or interfaces with tenant-performed adaptations. This creates uncertainty regarding the allocation of risk in the event of damage, rework, or schedule impact. Increases the risk of disputes related to tenant-driven changes and delays.",
  },
  {
    id: 3,
    title: "Limited incentives for proactive risk mitigation",
    body: "The contract contains few mechanisms that actively incentivise early identification and mitigation of design, schedule, or execution risks beyond basic compliance obligations.",
  },
  {
    id: 4,
    title: "Incomplete handover documentation requirements",
    body: "The contract lacks specificity on documentation completeness standards and the process for verifying that handover documentation meets the required standard before practical completion is accepted.",
  },
  {
    id: 5,
    title: "Weak subcontractor oversight provisions",
    body: "Requirements for the contractor to manage and oversee subcontractors are general in nature, with limited audit rights and no requirement to flow down key performance obligations to specialist subcontractors.",
  },
  {
    id: 6,
    title: "Absence of clear BIM execution plan requirements",
    body: "No structured requirements for a BIM Execution Plan, information delivery milestones, or clash detection processes are specified, creating risk around coordination quality and as-built record accuracy.",
  },
]

const POSITIVES = [
  {
    id: 1,
    title: "Clear acceptance criteria",
    body: "The contract defines concrete quality requirements to be met at completion and acceptance. These establish clear conditions for delivery, reducing interpretive ambiguity and the risk of disputes related to workmanship or contractual standards, strengthening the developer's position in acceptance and warranty matters.",
  },
  {
    id: 2,
    title: "Comprehensive scope allocation",
    body: "The contract defines concrete quality requirements to be met at completion and acceptance. These establish clear conditions for delivery, reducing interpretive ambiguity and the risk of disputes related to workmanship or contractual standards, strengthening the developer's position in acceptance and warranty matters.",
  },
  {
    id: 3,
    title: "Clear allocation of regulatory responsibility",
    body: "Responsibility for managing approvals, inspections, and regulatory obligations is explicitly placed with the contractor, minimising the developer's exposure to permitting and compliance risk and reducing the risk of compliance caused by unclear regulatory ownership.",
  },
  {
    id: 4,
    title: "Structured change management process",
    body: "The contract includes a defined change order procedure with clear approval thresholds, notification periods, and cost assessment requirements, reducing the risk of scope creep and uncontrolled cost escalation.",
  },
  {
    id: 5,
    title: "Defined defects liability period",
    body: "A clearly specified defects liability period with explicit obligations on the contractor to remedy defects at no additional cost provides strong post-completion protection for the developer.",
  },
  {
    id: 6,
    title: "Robust dispute resolution mechanism",
    body: "A multi-tiered dispute resolution clause escalating from senior management negotiation through adjudication to arbitration provides structured and enforceable mechanisms for resolving disagreements efficiently.",
  },
]

// Each entry is either a "version" (with label) or an "edit" event (pencil icon)
const VERSION_ENTRIES = [
  {
    type: "version",
    id: "v1.5",
    label: "v1.5",
    isCurrent: true,
    author: "J. Dahl",
    action: "Added 7 new files:",
    files: [
      { id: "f1", name: "V31701-hydrofor-copy.pdf", kind: "pdf", highlight: true, highlightText: "Added as new version" },
      { id: "f2", name: "01 - Kontrakt Totalentreprise NS…", kind: "xlsx" },
      { id: "f3", name: "03 - 240311 Kontraktsmøte 1 - S…", kind: "xlsx" },
      { id: "f4", name: "04 - 240208 - Avklaringsmøte …", kind: "other" },
      { id: "f5", name: "06 - 240105 Avklaringsmøte 1 - …", kind: "pdf" },
      { id: "f6", name: "07 - Stortingsgata 10 - Bok 0.pdf", kind: "pdf" },
      { id: "f7", name: "Appendix_G_Schedule.pdf", kind: "pdf" },
    ],
  },
  {
    type: "edit",
    id: "edit-1",
    label: "v1.5",
    author: "J. Dahl",
    action: "Removed 7 new files:",
    files: [
      { id: "e1", name: "V31701-hydrofor-copy.pdf", kind: "pdf", highlight: true, highlightText: "Removed as a file" },
      { id: "e2", name: "01 - Kontrakt Totalentreprise NS…", kind: "xlsx" },
      { id: "e3", name: "03 - 240311 Kontraktsmøte 1 - S…", kind: "xlsx" },
      { id: "e4", name: "04 - 240208 - Avklaringsmøte …", kind: "pdf" },
      { id: "e5", name: "06 - 240105 Avklaringsmøte 1 - …", kind: "pdf" },
      { id: "e6", name: "07 - Stortingsgata 10 - Bok 0.pdf", kind: "pdf" },
      { id: "e7", name: "Appendix_G_Schedule.pdf", kind: "pdf" },
    ],
  },
  {
    type: "version",
    id: "v1.0",
    label: "v1.0",
    isCurrent: false,
    author: "Matthew Harrison-Raft",
    action: "created the first version by analysing 23 files:",
    files: Array.from({ length: 23 }, (_, i) => ({
      id: `init-${i}`,
      name: `Document ${String(i + 1).padStart(2, "0")}.pdf`,
      kind: "pdf",
    })),
  },
]

const EXPLORE_CARDS = [
  {
    id: "risk-matrix",
    title: "Risk matrix",
    description: "Visualise and prioritise contractual risks by likelihood and impact.",
    icon: BarChart,
  },
  {
    id: "clause-compare",
    title: "Clause comparison",
    description: "Compare key clauses against your standard contract templates.",
    icon: Layers,
  },
  {
    id: "benchmarking",
    title: "Market benchmarking",
    description: "Benchmark commercial terms against recent comparable tenders.",
    icon: Globe,
  },
]

// ── Sub-components ────────────────────────────────────────────────────────────

function SidebarItem({ icon, label, active, indent = 0, badge, onClick, children }) {
  const [expanded, setExpanded] = useState(true)
  const hasChildren = !!children
  const paddingLeft = 8 + indent * 16

  return (
    <div>
      <div
        className={cn(
          "group flex items-center gap-2 rounded-md py-[5px] pr-2 cursor-pointer select-none text-[13px] leading-[20px]",
          active
            ? "bg-[#F0F0F0] text-gray-900 font-medium"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
        )}
        style={{ paddingLeft }}
        onClick={() => {
          if (hasChildren) setExpanded((v) => !v)
          onClick?.()
        }}
      >
        {hasChildren && (
          <HugeiconsIcon
            icon={expanded ? ChevronDown : ChevronRight}
            size={14}
            className="shrink-0 text-gray-400"
          />
        )}
        {!hasChildren && icon && (
          <HugeiconsIcon icon={icon} size={14} className="shrink-0 text-gray-400" />
        )}
        <span className="flex-1 truncate">{label}</span>
        {badge != null && (
          <span className="ml-auto text-[11px] font-medium text-gray-500 bg-gray-100 rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
            {badge}
          </span>
        )}
      </div>
      {hasChildren && expanded && <div>{children}</div>}
    </div>
  )
}

function SidebarSection({ label, children }) {
  return (
    <div className="mt-3">
      <p className="px-2 pb-1 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
        {label}
      </p>
      {children}
    </div>
  )
}

// ── File type icon ─────────────────────────────────────────────────────────────

function FileKindIcon({ kind, size = 20 }) {
  if (kind === "pdf") {
    return (
      <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <path d="M8.75065 1.16406H3.50065C3.19123 1.16406 2.89449 1.28698 2.6757 1.50577C2.4569 1.72456 2.33398 2.02131 2.33398 2.33073V11.664C2.33398 11.9735 2.4569 12.2702 2.6757 12.489C2.89449 12.7078 3.19123 12.8307 3.50065 12.8307H10.5007C10.8101 12.8307 11.1068 12.7078 11.3256 12.489C11.5444 12.2702 11.6673 11.9735 11.6673 11.664V4.08073L8.75065 1.16406Z" fill="#FA0F00"/>
        <path d="M8.16602 1.16406V3.4974C8.16602 3.80682 8.28892 4.10357 8.50773 4.32236C8.72654 4.54115 9.02328 4.66406 9.33268 4.66406H11.666" fill="#FA0F00"/>
        <path d="M8.75 0.585938V2.91927C8.75 3.22869 8.87291 3.52544 9.09172 3.74423C9.31053 3.96302 9.60727 4.08594 9.91667 4.08594H12.25" fill="white" fillOpacity="0.6"/>
        <path d="M3.47461 9.91657V7.06641H4.57711C4.71594 7.06641 4.8398 7.08816 4.94869 7.13174C5.05758 7.17257 5.14878 7.23248 5.22228 7.31141C5.2985 7.39033 5.35567 7.48565 5.39378 7.59724C5.43189 7.70883 5.45094 7.83407 5.45094 7.97291C5.45094 8.11174 5.43189 8.23698 5.39378 8.34857C5.35567 8.46016 5.2985 8.55548 5.22228 8.63441C5.14878 8.71333 5.05758 8.77458 4.94869 8.81816C4.8398 8.85899 4.71594 8.87941 4.57711 8.87941H4.09119V9.91657H3.47461ZM4.09119 8.38532H4.42194C4.56622 8.38532 4.66558 8.35808 4.72003 8.30366C4.77719 8.24923 4.80578 8.1594 4.80578 8.03416V7.91166C4.80578 7.78641 4.77719 7.69658 4.72003 7.64216C4.66558 7.58773 4.56622 7.56049 4.42194 7.56049H4.09119V8.38532ZM6.03737 7.06641H6.95612C7.33995 7.06641 7.62438 7.18891 7.80953 7.43391C7.99463 7.67891 8.0872 8.03141 8.0872 8.49149C8.0872 8.95156 7.99463 9.30407 7.80953 9.54907C7.62438 9.79407 7.33995 9.91657 6.95612 9.91657H6.03737V7.06641ZM6.91528 9.43474C7.09763 9.43474 7.23104 9.37623 7.31545 9.25916C7.3998 9.14208 7.44203 8.97198 7.44203 8.74874V8.23016C7.44203 8.00966 7.3998 7.8409 7.31545 7.72382C7.23104 7.60675 7.09763 7.54824 6.91528 7.54824H6.6417V9.43474H6.91528ZM8.7144 9.91657V7.06641H10.605V7.56866H9.3269V8.22199H10.4702V8.72424H9.3269V9.91657H8.7144Z" fill="white"/>
      </svg>
    )
  }
  if (kind === "xlsx") {
    return (
      <svg width={size} height={size} viewBox="0 0 486 500" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <defs>
          <radialGradient id="xe-a" cx="-746.66" cy="781.44" r="13.89" fx="-746.66" fy="781.44" gradientTransform="matrix(-28.32596 -29.80763 -23.11916 21.97986 -2596.39 -38900.31)" gradientUnits="userSpaceOnUse">
            <stop offset=".06" stopColor="#379539"/><stop offset=".42" stopColor="#297c2d"/><stop offset=".7" stopColor="#15561c"/>
          </radialGradient>
          <radialGradient id="xe-b" cx="-773.19" cy="771.25" r="13.89" fx="-773.19" fy="771.25" gradientTransform="matrix(-11.97612 -11.58137 -8.95853 9.26806 -2155.12 -15858.88)" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#073b10"/><stop offset=".99" stopColor="#084a13" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="xe-f" cx="-824.11" cy="810.99" r="13.89" fx="-824.11" fy="810.99" gradientTransform="matrix(-9.02 0 0 19.09 -7120.4 -15378.69)" gradientUnits="userSpaceOnUse">
            <stop offset=".29" stopColor="#4eb43b"/><stop offset="1" stopColor="#72cc61" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="xe-h" cx="-769.14" cy="808.9" r="13.89" fx="-769.14" fy="808.9" gradientTransform="matrix(-16.9077 -13.68182 13.64112 -16.86345 -23523.37 3309.71)" gradientUnits="userSpaceOnUse">
            <stop offset=".44" stopColor="#79e96d"/><stop offset="1" stopColor="#d0eb76"/>
          </radialGradient>
          <radialGradient id="xe-i" cx="-675.64" cy="793.28" r="13.89" fx="-675.64" fy="793.28" gradientTransform="matrix(15.99196 15.99755 45.54153 -45.54797 -25315.85 47178.18)" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#20a85e"/><stop offset=".94" stopColor="#09442a"/>
          </radialGradient>
          <radialGradient id="xe-j" cx="-657.62" cy="853.99" r="13.89" fx="-657.62" fy="853.99" gradientTransform="matrix(0 11.2 12.9 0 -10902.85 7734.8)" gradientUnits="userSpaceOnUse">
            <stop offset=".58" stopColor="#33a662" stopOpacity="0"/><stop offset=".97" stopColor="#98f0b0"/>
          </radialGradient>
          <linearGradient id="xe-c" x1="69.43" x2="260.84" y1="210.33" y2="210.33" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#52d17c"/><stop offset=".33" stopColor="#4aa647"/>
          </linearGradient>
          <linearGradient id="xe-d" x1="194.4" x2="194.4" y1="335.33" y2="161.68" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#29852f"/><stop offset=".5" stopColor="#4aa647" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="xe-e" x1="80.49" x2="311.45" y1="297.22" y2="497.54" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#66d052"/><stop offset="1" stopColor="#85e972"/>
          </linearGradient>
          <linearGradient id="xe-g" x1="182.11" x2="69.43" y1="377" y2="377" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse">
            <stop offset=".18" stopColor="#c0e075" stopOpacity="0"/><stop offset="1" stopColor="#d1eb95"/>
          </linearGradient>
        </defs>
        <path d="M69.43 159.72c0-34.52 27.98-62.5 62.49-62.5h354.09v361.11c0 23.01-18.65 41.67-41.66 41.67H152.74c-46.01 0-83.31-37.31-83.31-83.33V159.72Z" style={{fill:"url(#xe-a)"}}/>
        <path d="M69.43 159.72c0-34.52 27.98-62.5 62.49-62.5h354.09v361.11c0 23.01-18.65 41.67-41.66 41.67H152.74c-46.01 0-83.31-37.31-83.31-83.33V159.72Z" style={{fill:"url(#xe-b)",fillOpacity:.7}}/>
        <path d="M69.43 229.17c0-34.52 27.98-62.5 62.49-62.5h187.46c-23.01 0-41.66 18.66-41.66 41.67v83.33c0 23.01-18.65 41.67-41.66 41.67h-83.31c-46.01 0-83.31 37.31-83.31 83.33v-187.5Z" style={{fill:"url(#xe-d)",fillOpacity:.3}}/>
        <path d="M69.43 229.17c0-34.52 27.98-62.5 62.49-62.5h187.46c-23.01 0-41.66 18.66-41.66 41.67v83.33c0 23.01-18.65 41.67-41.66 41.67h-83.31c-46.01 0-83.31 37.31-83.31 83.33v-187.5Z" style={{fill:"url(#xe-c)"}}/>
        <path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style={{fill:"url(#xe-e)"}}/>
        <path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style={{fill:"url(#xe-f)"}}/>
        <path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style={{fill:"url(#xe-g)"}}/>
        <rect width="208.29" height="166.67" x="277.71" rx="41.66" ry="41.66" style={{fill:"url(#xe-h)"}}/>
        <rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style={{fill:"url(#xe-i)"}}/>
        <rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style={{fill:"url(#xe-j)",fillOpacity:.3}}/>
        <path d="M169.48 410.71h-34.25l-21.5-40.47c-.77-1.42-1.36-2.54-1.77-3.37-.35-.88-.74-1.89-1.15-3.01h-.35c-.53 1.42-1.03 2.57-1.5 3.45-.47.89-1.03 1.98-1.68 3.28l-22.3 40.11h-32.3l38.76-63.58-36.1-63.4h33.8l19.11 36.13c.77 1.48 1.42 2.78 1.95 3.9.59 1.06 1.18 2.33 1.77 3.81h.35l1.95-4.07c.53-1 1.24-2.33 2.12-3.98l19.82-35.77h32.21l-36.63 62.43 37.7 64.55Z" style={{fill:"#fff"}}/>
      </svg>
    )
  }
  // docx / default — blue document icon
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <path d="M8.75065 1.16406H3.50065C3.19123 1.16406 2.89449 1.28698 2.6757 1.50577C2.4569 1.72456 2.33398 2.02131 2.33398 2.33073V11.664C2.33398 11.9735 2.4569 12.2702 2.6757 12.489C2.89449 12.7078 3.19123 12.8307 3.50065 12.8307H10.5007C10.8101 12.8307 11.1068 12.7078 11.3256 12.489C11.5444 12.2702 11.6673 11.9735 11.6673 11.664V4.08073L8.75065 1.16406Z" fill="#4C8CFB"/>
      <path d="M8.16602 1.16406V3.4974C8.16602 3.80682 8.28892 4.10357 8.50773 4.32236C8.72654 4.54115 9.02328 4.66406 9.33268 4.66406H11.666" fill="#4C8CFB"/>
      <path d="M9.1875 6.5625H3.9375V7.21875H9.1875V6.5625Z" fill="white"/>
      <path d="M9.1875 7.65625H3.9375V8.3125H9.1875V7.65625Z" fill="white"/>
      <path d="M9.1875 8.75H3.9375V9.40625H9.1875V8.75Z" fill="white"/>
      <path d="M7.4375 9.84375H3.9375V10.5H7.4375V9.84375Z" fill="white"/>
      <path d="M8.75 0.585938V2.91927C8.75 3.22869 8.87291 3.52544 9.09172 3.74423C9.31053 3.96302 9.60727 4.08594 9.91667 4.08594H12.25" fill="white" fillOpacity="0.5"/>
    </svg>
  )
}

// ── Version entry ──────────────────────────────────────────────────────────────

function VersionEntry({ entry, isLast }) {
  const [filesExpanded, setFilesExpanded] = useState(
    entry.type === "edit" || (entry.type === "version" && entry.isCurrent)
  )
  const [expandedFileId, setExpandedFileId] = useState(
    entry.files.find((f) => f.highlight)?.id ?? null
  )

  const isCurrentVersion = entry.type === "version" && entry.isCurrent
  const isOldVersion = entry.type === "version" && !entry.isCurrent
  const isEdit = entry.type === "edit"

  return (
    <div className="flex pl-1 pr-2 pt-3">
      {/* Left timeline column — 36px wide */}
      <div className="w-9 shrink-0 flex flex-col items-center">
        {isCurrentVersion && (
          <div className="w-4 h-4 rounded-full bg-[#4f54c1] flex items-center justify-center shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-white" />
          </div>
        )}
        {isEdit && (
          <HugeiconsIcon icon={PencilEdit01Icon} size={16} type="solid" className="text-gray-400 shrink-0" />
        )}
        {isOldVersion && (
          <div className="w-3 h-3 rounded-full border border-gray-300 shrink-0 mt-[2px]" />
        )}
        {!isLast && (
          <div className="w-px flex-1 bg-[#e5e5e8] mt-1" />
        )}
      </div>

      {/* Right content column */}
      <div className="flex-1 min-w-0 pb-4 pl-2">
        {/* Version label */}
        {(entry.type === "version" || (isEdit && entry.label)) && (
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[18px] font-medium leading-none text-gray-900">
              {entry.label}
            </span>
            {isCurrentVersion && (
              <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 border border-[#e5e5e8] rounded-[6px] px-1.5 py-0.5 bg-white leading-none shrink-0">
                <span className="w-[6px] h-[6px] rounded-full bg-green-500 shrink-0" />
                Current version
              </span>
            )}
          </div>
        )}

        {/* Author + action */}
        <p className="text-sm font-medium text-gray-900 leading-snug mt-2">{entry.author}</p>
        <p className="text-sm text-[#696a71] mt-0.5 mb-2">{entry.action}</p>

        {/* File list */}
        {filesExpanded && (
          <div className="mb-2 space-y-1">
            {entry.files.map((file, fileIdx) => (
              <div key={file.id} className="relative">
                {/* L-connector branch (fixed 15px = center of 24px icon) */}
                <div className="absolute left-0 top-0 h-[15px] w-3 border-l border-b border-[#e5e5e8] rounded-bl-[3px]" />
                {/* Vertical trunk — extends through note row + gap to next item */}
                {fileIdx < entry.files.length - 1 && (
                  <div className="absolute left-0 top-[15px] bottom-[-5px] w-px bg-[#e5e5e8]" />
                )}
                <div className="pl-4 flex items-center gap-1">
                  <div className="w-6 h-6 flex items-center justify-center shrink-0">
                    <FileKindIcon kind={file.kind} size={14} />
                  </div>
                  <span className="text-xs text-gray-800 truncate flex-1 min-w-0">
                    {file.name}
                  </span>
                  {file.highlight && (
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => setExpandedFileId((prev) => (prev === file.id ? null : file.id))}
                    >
                      <HugeiconsIcon
                        icon={ChevronDown}
                        size={14}
                        className={cn("text-gray-400 transition-transform", expandedFileId === file.id ? "rotate-180" : "")}
                      />
                    </Button>
                  )}
                </div>
                {file.highlight && expandedFileId === file.id && (
                  <div className="flex items-center gap-1.5 mt-1 pl-[27px]">
                    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" className="shrink-0">
                      <path d="M1 0 L1 8 Q1 12 5 12 L16 12" stroke="#e5e5e8" strokeWidth="1" fill="none" strokeLinecap="round"/>
                    </svg>
                    <span className="text-xs text-[#696a71]">{file.highlightText}</span>
                    <button className="text-xs font-medium text-blue-600 hover:text-blue-700 border-0 bg-transparent cursor-pointer p-0 ml-1 whitespace-nowrap shrink-0">
                      View
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Show/hide toggle */}
        <Button
          variant="outline"
          size="xs"
          className="px-2 rounded-[24px]"
          onClick={() => setFilesExpanded((v) => !v)}
        >
          {filesExpanded ? "Hide files" : `Show ${entry.files.length} files`}
          <HugeiconsIcon
            icon={ChevronDown}
            size={14}
            className={cn("transition-transform duration-150", filesExpanded ? "rotate-180" : "")}
          />
        </Button>
      </div>
    </div>
  )
}

// ── Version history panel ──────────────────────────────────────────────────────

function VersionHistoryPanel({ onClose }) {
  const versionCount = VERSION_ENTRIES.filter((e) => e.type === "version").length

  return (
    <div className="w-[290px] shrink-0 border-l border-gray-200 bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
        <span className="text-[15px] text-foreground">{versionCount} versions</span>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <HugeiconsIcon icon={Cancel} size={18} strokeWidth={1.15} />
        </Button>
      </div>

      {/* Entry list */}
      <div className="flex-1 overflow-y-auto">
        {VERSION_ENTRIES.map((entry, idx) => (
          <VersionEntry key={entry.id} entry={entry} isLast={idx === VERSION_ENTRIES.length - 1} />
        ))}
      </div>
    </div>
  )
}

function RiskCard({ type, items }) {
  const isNegative = type === "concern"
  const count = items.length
  const [expanded, setExpanded] = useState(null)
  const [feedbackGiven, setFeedbackGiven] = useState({})

  return (
    <div className="flex-1 min-w-0 rounded-xl border border-gray-200 bg-white overflow-hidden">
      {/* Card header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
        <div
          className={cn(
            "w-5 h-5 rounded flex items-center justify-center text-white shrink-0",
            isNegative ? "bg-red-500" : "bg-green-500"
          )}
        >
          <HugeiconsIcon icon={isNegative ? Cancel : PlusSignIcon} size={12} />
        </div>
        <span className="text-sm font-semibold text-gray-900">
          {isNegative ? "Areas of concern" : "Positives"}{" "}
          <span className="font-normal text-gray-500">{count}</span>
        </span>
      </div>

      {/* Items */}
      <div className="divide-y divide-gray-50">
        {items.map((item) => {
          const isOpen = expanded === item.id
          const feedback = feedbackGiven[item.id]

          return (
            <div
              key={item.id}
              className="px-4 py-3 hover:bg-gray-50/60 transition-colors cursor-pointer"
              onClick={() => setExpanded(isOpen ? null : item.id)}
            >
              <p className="text-sm font-medium text-gray-900 mb-1">{item.title}</p>
              <p
                className={cn(
                  "text-xs text-gray-500 leading-relaxed transition-all",
                  isOpen ? "" : "line-clamp-3"
                )}
              >
                {item.body}
              </p>
              {isOpen && (
                <div
                  className="flex items-center gap-2 mt-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    className={cn(
                      "flex items-center justify-center w-7 h-7 rounded border border-gray-200 transition-colors cursor-pointer",
                      feedback === "up"
                        ? "bg-green-50 border-green-200 text-green-600"
                        : "bg-transparent text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                    )}
                    onClick={() =>
                      setFeedbackGiven((p) => ({ ...p, [item.id]: p[item.id] === "up" ? null : "up" }))
                    }
                  >
                    <HugeiconsIcon icon={ThumbsUp} size={13} />
                  </button>
                  <button
                    className={cn(
                      "flex items-center justify-center w-7 h-7 rounded border border-gray-200 transition-colors cursor-pointer",
                      feedback === "down"
                        ? "bg-red-50 border-red-200 text-red-500"
                        : "bg-transparent text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                    )}
                    onClick={() =>
                      setFeedbackGiven((p) => ({ ...p, [item.id]: p[item.id] === "down" ? null : "down" }))
                    }
                  >
                    <HugeiconsIcon icon={ThumbsDown} size={13} />
                  </button>
                  <button
                    className="flex items-center justify-center w-7 h-7 rounded border border-gray-200 text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => {}}
                  >
                    <HugeiconsIcon icon={MessageAdd01Icon} size={13} />
                  </button>
                  <button
                    className="flex items-center justify-center w-7 h-7 rounded border border-gray-200 text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => {}}
                  >
                    <HugeiconsIcon icon={MoreHorizontalIcon} size={13} />
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function TabContent({ activeTab, onOpenVersionHistory }) {
  if (activeTab === "activity") {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
          <HugeiconsIcon icon={History} size={20} className="text-gray-400" />
        </div>
        <p className="text-sm font-medium text-gray-700">Activity log</p>
        <p className="text-xs text-gray-400 text-center max-w-xs">
          All changes, comments, and file uploads will appear here.
        </p>
      </div>
    )
  }

  if (activeTab === "files") {
    return (
      <div className="py-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">All files</h3>
          <span className="text-xs text-gray-400">21 documents</span>
        </div>
        <div className="grid gap-2">
          {VERSIONS.flatMap((v) => v.files).slice(0, 12).map((file, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center shrink-0">
                <HugeiconsIcon icon={FileText} size={16} className="text-gray-400" />
              </div>
              <span className="text-sm text-gray-700 truncate">{file}</span>
              <span className="ml-auto text-xs text-gray-400 shrink-0">PDF</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (activeTab === "settings") {
    return (
      <div className="py-6 max-w-lg">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Evaluation settings</h3>
        <div className="space-y-4">
          {[
            { label: "Evaluation name", value: "RFP area" },
            { label: "Client", value: "Nye Veier AS" },
            { label: "Tender reference", value: "NV-2024-E134-001" },
          ].map((field) => (
            <div key={field.label}>
              <label className="block text-xs font-medium text-gray-600 mb-1">{field.label}</label>
              <input
                type="text"
                defaultValue={field.value}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (activeTab === "version-history") {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
          <HugeiconsIcon icon={History} size={20} className="text-blue-400" />
        </div>
        <p className="text-sm font-medium text-gray-700">Version history is open</p>
        <p className="text-xs text-gray-400 text-center max-w-xs">
          Review and compare versions in the panel on the right.
        </p>
      </div>
    )
  }

  // Default: overview tab with Risk overview + Explore
  return (
    <>
      {/* Risk overview */}
      <section className="mb-8">
        <h2 className="text-[15px] font-semibold text-gray-900 mb-4">Risk overview</h2>
        <div className="flex gap-4 items-start">
          <RiskCard type="concern" items={AREAS_OF_CONCERN} />
          <RiskCard type="positive" items={POSITIVES} />
        </div>
      </section>

      {/* Explore and analyse */}
      <section>
        <h2 className="text-[15px] font-semibold text-gray-900 mb-4">Explore and analyse</h2>
        <div className="grid grid-cols-2 gap-4">
          {EXPLORE_CARDS.map((card) => (
            <div
              key={card.id}
              className="group rounded-xl border border-gray-200 bg-white p-5 hover:border-blue-200 hover:shadow-sm cursor-pointer transition-all"
            >
              <div className="w-9 h-9 rounded-lg bg-gray-100 group-hover:bg-blue-50 flex items-center justify-center mb-3 transition-colors">
                <HugeiconsIcon icon={card.icon} size={18} className="text-gray-500 group-hover:text-blue-500 transition-colors" />
              </div>
              <p className="text-sm font-semibold text-gray-900 mb-1">{card.title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{card.description}</p>
            </div>
          ))}
          {/* CTA card */}
          <div className="rounded-xl border-2 border-dashed border-gray-200 bg-transparent p-5 flex flex-col items-center justify-center gap-2 text-center cursor-pointer hover:border-gray-300 transition-colors">
            <HugeiconsIcon icon={PlusSignIcon} size={20} className="text-gray-300" />
            <p className="text-xs text-gray-400">Request a new analysis</p>
          </div>
        </div>
      </section>
    </>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

export default function RfpAreaPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [showVersionHistory, setShowVersionHistory] = useState(true)
  const [activeNav, setActiveNav] = useState("rfp-area")

  function handleTabChange(tabId) {
    if (tabId === "version-history") {
      setShowVersionHistory((v) => !v)
    } else {
      setActiveTab(tabId)
    }
  }

  return (
    <div className="flex h-full overflow-hidden bg-white">
      {/* ── Left sidebar ──────────────────────────────────────────────── */}
      <aside className="w-[242px] shrink-0 border-r border-gray-200 bg-white flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {/* Workspace header */}
          <div className="flex items-center gap-2 px-2 py-2 border-b border-gray-100">
            {/* Avatar */}
            <div className="w-[28px] h-[28px] rounded-md bg-gray-800 flex items-center justify-center shrink-0">
              <span className="text-[10px] font-bold text-white leading-none">SK</span>
            </div>
            <button className="flex-1 flex items-center gap-1 text-[13px] font-semibold text-gray-900 hover:text-gray-700 bg-transparent border-0 cursor-pointer text-left p-0">
              Skanska AS
              <HugeiconsIcon icon={ChevronDown} size={13} className="text-gray-400 shrink-0" />
            </button>
            <button className="flex items-center justify-center w-[28px] h-[28px] rounded hover:bg-gray-100 text-gray-400 border-0 bg-transparent cursor-pointer">
              <HugeiconsIcon icon={Search01Icon} size={14} />
            </button>
            <button className="flex items-center justify-center w-[28px] h-[28px] rounded hover:bg-gray-100 text-gray-400 border-0 bg-transparent cursor-pointer">
              <HugeiconsIcon icon={Settings01Icon} size={14} />
            </button>
          </div>

          {/* Top nav */}
          <div className="px-2 pt-2">
            {[
              { id: "home", label: "Home", icon: Home01Icon },
              { id: "notifications", label: "Notifications", icon: Bell },
              { id: "tasks", label: "My tasks", icon: Task01Icon },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-2 py-[6px] rounded-md text-[13px] text-left transition-colors cursor-pointer border-0 bg-transparent",
                  activeNav === item.id
                    ? "bg-[#F0F0F0] text-gray-900 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <HugeiconsIcon icon={item.icon} size={15} className="shrink-0 text-gray-500" />
                {item.label}
              </button>
            ))}
          </div>

          {/* Your workspace */}
          <SidebarSection label="Your workspace">
            {/* Project with expand */}
            <div>
              <div
                className="flex items-center gap-1.5 px-2 py-[5px] rounded-md text-[13px] text-gray-600 hover:bg-gray-50 cursor-pointer"
                onClick={() => {}}
              >
                <div className="w-5 h-5 rounded bg-gray-200 flex items-center justify-center shrink-0">
                  <span className="text-[9px] font-bold text-gray-600">E3</span>
                </div>
                <span className="flex-1 truncate font-medium text-gray-700">E39 Sotra Bridge Expansion</span>
              </div>

              {/* Evaluations */}
              <button
                onClick={() => setActiveNav("evaluations")}
                className={cn(
                  "w-full flex items-center gap-2 pl-6 pr-2 py-[5px] rounded-md text-[13px] text-left cursor-pointer border-0 bg-transparent transition-colors",
                  activeNav === "evaluations"
                    ? "bg-[#F0F0F0] text-gray-900 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <span className="flex-1 truncate">Evaluations</span>
                <span className="text-[11px] font-medium text-gray-500 bg-gray-100 rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  5
                </span>
              </button>

              {/* Stage II Review */}
              <button
                onClick={() => setActiveNav("stage-ii")}
                className={cn(
                  "w-full flex items-center gap-2 pl-10 pr-2 py-[5px] rounded-md text-[13px] text-left cursor-pointer border-0 bg-transparent transition-colors",
                  activeNav === "stage-ii"
                    ? "bg-[#F0F0F0] text-gray-900 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <span className="flex-1 truncate">Stage II Review</span>
              </button>

              {/* RFP area */}
              <button
                onClick={() => setActiveNav("rfp-area")}
                className={cn(
                  "w-full flex items-center gap-2 pl-14 pr-2 py-[5px] rounded-md text-[13px] text-left cursor-pointer border-0 bg-transparent transition-colors",
                  activeNav === "rfp-area"
                    ? "bg-[#F0F0F0] text-gray-900 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <HugeiconsIcon icon={FileText} size={13} className="shrink-0 text-gray-400" />
                <span className="flex-1 truncate">RFP area</span>
              </button>

              {/* Bid area */}
              <button
                onClick={() => setActiveNav("bid-area")}
                className={cn(
                  "w-full flex items-center gap-2 pl-14 pr-2 py-[5px] rounded-md text-[13px] text-left cursor-pointer border-0 bg-transparent transition-colors",
                  activeNav === "bid-area"
                    ? "bg-[#F0F0F0] text-gray-900 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <HugeiconsIcon icon={FileText} size={13} className="shrink-0 text-gray-400" />
                <span className="flex-1 truncate">Bid area</span>
              </button>

              {/* Insights and tasks */}
              <button
                onClick={() => setActiveNav("insights-tasks")}
                className={cn(
                  "w-full flex items-center gap-2 pl-14 pr-2 py-[5px] rounded-md text-[13px] text-left cursor-pointer border-0 bg-transparent transition-colors",
                  activeNav === "insights-tasks"
                    ? "bg-[#F0F0F0] text-gray-900 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <HugeiconsIcon icon={BarChart} size={13} className="shrink-0 text-gray-400" />
                <span className="flex-1 truncate">Insights and tasks</span>
              </button>
            </div>

            {/* Insights */}
            <button
              onClick={() => setActiveNav("insights")}
              className={cn(
                "w-full flex items-center gap-2 px-2 py-[5px] rounded-md text-[13px] text-left cursor-pointer border-0 bg-transparent transition-colors",
                activeNav === "insights"
                  ? "bg-[#F0F0F0] text-gray-900 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <HugeiconsIcon icon={Analytics} size={15} className="shrink-0 text-gray-400" />
              <span className="flex-1 truncate">Insights</span>
            </button>
          </SidebarSection>

          {/* Favourites */}
          <SidebarSection label="Favourites">
            {[
              { id: "fav-1", label: "E39 Sotra Bridge Expa..." },
              { id: "fav-2", label: "Development Evaluation 1" },
            ].map((fav) => (
              <button
                key={fav.id}
                onClick={() => setActiveNav(fav.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-2 py-[5px] rounded-md text-[13px] text-left cursor-pointer border-0 bg-transparent transition-colors",
                  activeNav === fav.id
                    ? "bg-[#F0F0F0] text-gray-900 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <HugeiconsIcon icon={Star} size={14} className="shrink-0 text-gray-400" />
                <span className="flex-1 truncate">{fav.label}</span>
              </button>
            ))}
          </SidebarSection>
        </div>

        {/* Help and support */}
        <div className="border-t border-gray-100 px-2 py-2">
          <button
            onClick={() => setActiveNav("help")}
            className={cn(
              "w-full flex items-center gap-2 px-2 py-[6px] rounded-md text-[13px] text-left cursor-pointer border-0 bg-transparent transition-colors",
              activeNav === "help"
                ? "bg-[#F0F0F0] text-gray-900 font-medium"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            <HugeiconsIcon icon={HelpCircleIcon} size={15} className="shrink-0 text-gray-400" />
            Help and support
          </button>
        </div>
      </aside>

      {/* ── Main area ──────────────────────────────────────────────────── */}
      <div className="flex flex-1 min-w-0 overflow-hidden">
        {/* Content column */}
        <div className="flex-1 min-w-0 overflow-y-auto flex flex-col">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 px-6 pt-4 pb-0 text-xs text-gray-400">
            <span className="hover:text-gray-600 cursor-pointer">Stage II Review</span>
            <HugeiconsIcon icon={ChevronRight} size={11} />
            <span className="hover:text-gray-600 cursor-pointer">Tender</span>
          </div>

          {/* Page title */}
          <div className="px-6 pt-2 pb-4">
            <h1 className="text-[22px] font-bold text-gray-900 tracking-tight">
              Request For Proposal (RFP) area
            </h1>
          </div>

          {/* Tabs */}
          <div className="px-6 border-b border-gray-200">
            <div className="flex items-center gap-0">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2.5 text-sm border-b-2 transition-colors cursor-pointer border-0 bg-transparent -mb-px",
                    (tab.id === "version-history" ? showVersionHistory : activeTab === tab.id)
                      ? "border-gray-900 text-gray-900 font-medium"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  )}
                >
                  {tab.id === "version-history" && (
                    <HugeiconsIcon icon={History} size={13} className="shrink-0" />
                  )}
                  {tab.id === "files" && (
                    <HugeiconsIcon icon={FileText} size={13} className="shrink-0" />
                  )}
                  {tab.id === "settings" && (
                    <HugeiconsIcon icon={Settings01Icon} size={13} className="shrink-0" />
                  )}
                  {tab.id === "activity" && (
                    <HugeiconsIcon icon={History} size={13} className="shrink-0" />
                  )}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab content */}
          <div className="flex-1 px-6 py-5">
            <TabContent
              activeTab={activeTab}
              onOpenVersionHistory={() => {
                setShowVersionHistory(true)
                setActiveTab("version-history")
              }}
            />
          </div>
        </div>

        {/* Version history side panel */}
        {showVersionHistory && (
          <VersionHistoryPanel onClose={() => setShowVersionHistory(false)} />
        )}
      </div>
    </div>
  )
}
