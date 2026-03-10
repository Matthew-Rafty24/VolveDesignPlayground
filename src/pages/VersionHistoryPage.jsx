import { useState } from "react"
import { X, ChevronUp, ChevronDown, Pencil } from "lucide-react"
import { cn } from "@/lib/utils"

// ─── File type SVG icons (sourced from Volve storybook) ───────────────────────

function PdfFileIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-px">
      <path d="M8.75065 1.16406H3.50065C3.19123 1.16406 2.89449 1.28698 2.6757 1.50577C2.4569 1.72456 2.33398 2.02131 2.33398 2.33073V11.664C2.33398 11.9735 2.4569 12.2702 2.6757 12.489C2.89449 12.7078 3.19123 12.8307 3.50065 12.8307H10.5007C10.8101 12.8307 11.1068 12.7078 11.3256 12.489C11.5444 12.2702 11.6673 11.9735 11.6673 11.664V4.08073L8.75065 1.16406Z" fill="#FA0F00"/>
      <path d="M8.16602 1.16406V3.4974C8.16602 3.80682 8.28892 4.10357 8.50773 4.32236C8.72654 4.54115 9.02328 4.66406 9.33268 4.66406H11.666" fill="#FA0F00"/>
      <path d="M8.75 0.585938V2.91927C8.75 3.22869 8.87291 3.52544 9.09172 3.74423C9.31053 3.96302 9.60727 4.08594 9.91667 4.08594H12.25" fill="white" fillOpacity="0.6"/>
      <path d="M3.47461 9.91657V7.06641H4.57711C4.71594 7.06641 4.8398 7.08816 4.94869 7.13174C5.05758 7.17257 5.14878 7.23248 5.22228 7.31141C5.2985 7.39033 5.35567 7.48565 5.39378 7.59724C5.43189 7.70883 5.45094 7.83407 5.45094 7.97291C5.45094 8.11174 5.43189 8.23698 5.39378 8.34857C5.35567 8.46016 5.2985 8.55548 5.22228 8.63441C5.14878 8.71333 5.05758 8.77458 4.94869 8.81816C4.8398 8.85899 4.71594 8.87941 4.57711 8.87941H4.09119V9.91657H3.47461ZM4.09119 8.38532H4.42194C4.56622 8.38532 4.66558 8.35808 4.72003 8.30366C4.77719 8.24923 4.80578 8.1594 4.80578 8.03416V7.91166C4.80578 7.78641 4.77719 7.69658 4.72003 7.64216C4.66558 7.58773 4.56622 7.56049 4.42194 7.56049H4.09119V8.38532ZM6.03737 7.06641H6.95612C7.33995 7.06641 7.62438 7.18891 7.80953 7.43391C7.99463 7.67891 8.0872 8.03141 8.0872 8.49149C8.0872 8.95156 7.99463 9.30407 7.80953 9.54907C7.62438 9.79407 7.33995 9.91657 6.95612 9.91657H6.03737V7.06641ZM6.91528 9.43474C7.09763 9.43474 7.23104 9.37623 7.31545 9.25916C7.3998 9.14208 7.44203 8.97198 7.44203 8.74874V8.23016C7.44203 8.00966 7.3998 7.8409 7.31545 7.72382C7.23104 7.60675 7.09763 7.54824 6.91528 7.54824H6.6417V9.43474H6.91528ZM8.7144 9.91657V7.06641H10.605V7.56866H9.3269V8.22199H10.4702V8.72424H9.3269V9.91657H8.7144Z" fill="white"/>
    </svg>
  )
}

function XlsFileIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 486 500" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-px">
      <defs>
        <radialGradient id="vh-xe-a" cx="-746.66" cy="781.44" r="13.89" fx="-746.66" fy="781.44" gradientTransform="matrix(-28.32596 -29.80763 -23.11916 21.97986 -2596.39 -38900.31)" gradientUnits="userSpaceOnUse">
          <stop offset=".06" stopColor="#379539"/><stop offset=".42" stopColor="#297c2d"/><stop offset=".7" stopColor="#15561c"/>
        </radialGradient>
        <radialGradient id="vh-xe-b" cx="-773.19" cy="771.25" r="13.89" fx="-773.19" fy="771.25" gradientTransform="matrix(-11.97612 -11.58137 -8.95853 9.26806 -2155.12 -15858.88)" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#073b10"/><stop offset=".99" stopColor="#084a13" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="vh-xe-f" cx="-824.11" cy="810.99" r="13.89" fx="-824.11" fy="810.99" gradientTransform="matrix(-9.02 0 0 19.09 -7120.4 -15378.69)" gradientUnits="userSpaceOnUse">
          <stop offset=".29" stopColor="#4eb43b"/><stop offset="1" stopColor="#72cc61" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="vh-xe-h" cx="-769.14" cy="808.9" r="13.89" fx="-769.14" fy="808.9" gradientTransform="matrix(-16.9077 -13.68182 13.64112 -16.86345 -23523.37 3309.71)" gradientUnits="userSpaceOnUse">
          <stop offset=".44" stopColor="#79e96d"/><stop offset="1" stopColor="#d0eb76"/>
        </radialGradient>
        <radialGradient id="vh-xe-i" cx="-675.64" cy="793.28" r="13.89" fx="-675.64" fy="793.28" gradientTransform="matrix(15.99196 15.99755 45.54153 -45.54797 -25315.85 47178.18)" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#20a85e"/><stop offset=".94" stopColor="#09442a"/>
        </radialGradient>
        <radialGradient id="vh-xe-j" cx="-657.62" cy="853.99" r="13.89" fx="-657.62" fy="853.99" gradientTransform="matrix(0 11.2 12.9 0 -10902.85 7734.8)" gradientUnits="userSpaceOnUse">
          <stop offset=".58" stopColor="#33a662" stopOpacity="0"/><stop offset=".97" stopColor="#98f0b0"/>
        </radialGradient>
        <linearGradient id="vh-xe-c" x1="69.43" x2="260.84" y1="210.33" y2="210.33" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#52d17c"/><stop offset=".33" stopColor="#4aa647"/>
        </linearGradient>
        <linearGradient id="vh-xe-d" x1="194.4" x2="194.4" y1="335.33" y2="161.68" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#29852f"/><stop offset=".5" stopColor="#4aa647" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="vh-xe-e" x1="80.49" x2="311.45" y1="297.22" y2="497.54" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#66d052"/><stop offset="1" stopColor="#85e972"/>
        </linearGradient>
        <linearGradient id="vh-xe-g" x1="182.11" x2="69.43" y1="377" y2="377" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse">
          <stop offset=".18" stopColor="#c0e075" stopOpacity="0"/><stop offset="1" stopColor="#d1eb95"/>
        </linearGradient>
      </defs>
      <path d="M69.43 159.72c0-34.52 27.98-62.5 62.49-62.5h354.09v361.11c0 23.01-18.65 41.67-41.66 41.67H152.74c-46.01 0-83.31-37.31-83.31-83.33V159.72Z" style={{fill:"url(#vh-xe-a)"}}/>
      <path d="M69.43 159.72c0-34.52 27.98-62.5 62.49-62.5h354.09v361.11c0 23.01-18.65 41.67-41.66 41.67H152.74c-46.01 0-83.31-37.31-83.31-83.33V159.72Z" style={{fill:"url(#vh-xe-b)",fillOpacity:.7}}/>
      <path d="M69.43 229.17c0-34.52 27.98-62.5 62.49-62.5h187.46c-23.01 0-41.66 18.66-41.66 41.67v83.33c0 23.01-18.65 41.67-41.66 41.67h-83.31c-46.01 0-83.31 37.31-83.31 83.33v-187.5Z" style={{fill:"url(#vh-xe-d)",fillOpacity:.3}}/>
      <path d="M69.43 229.17c0-34.52 27.98-62.5 62.49-62.5h187.46c-23.01 0-41.66 18.66-41.66 41.67v83.33c0 23.01-18.65 41.67-41.66 41.67h-83.31c-46.01 0-83.31 37.31-83.31 83.33v-187.5Z" style={{fill:"url(#vh-xe-c)"}}/>
      <path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style={{fill:"url(#vh-xe-e)"}}/>
      <path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style={{fill:"url(#vh-xe-f)"}}/>
      <path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style={{fill:"url(#vh-xe-g)"}}/>
      <rect width="208.29" height="166.67" x="277.71" rx="41.66" ry="41.66" style={{fill:"url(#vh-xe-h)"}}/>
      <rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style={{fill:"url(#vh-xe-i)"}}/>
      <rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style={{fill:"url(#vh-xe-j)",fillOpacity:.3}}/>
      <path d="M169.48 410.71h-34.25l-21.5-40.47c-.77-1.42-1.36-2.54-1.77-3.37-.35-.88-.74-1.89-1.15-3.01h-.35c-.53 1.42-1.03 2.57-1.5 3.45-.47.89-1.03 1.98-1.68 3.28l-22.3 40.11h-32.3l38.76-63.58-36.1-63.4h33.8l19.11 36.13c.77 1.48 1.42 2.78 1.95 3.9.59 1.06 1.18 2.33 1.77 3.81h.35l1.95-4.07c.53-1 1.24-2.33 2.12-3.98l19.82-35.77h32.21l-36.63 62.43 37.7 64.55Z" style={{fill:"#fff"}}/>
    </svg>
  )
}

function FileTypeIcon({ type }) {
  return type === "pdf" ? <PdfFileIcon /> : <XlsFileIcon />
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const ADDED_EXTRA_FILES = [
  { name: "01 - Kontrakt Totalentreprise NS...", type: "xls" },
  { name: "03 - 240311 Kontraktsmøte 1 - S...", type: "xls" },
  { name: "04 - 240208 Avklaringsmøte ...", type: "pdf" },
  { name: "06 - 240105 Avklaringsmøte 1 - ...", type: "pdf" },
  { name: "07 - Stortingsgata 10 - Bok 0.pdf", type: "pdf" },
  { name: "08 - 240310 Vedlegg til kontrakt.pdf", type: "pdf" },
]

const REMOVED_EXTRA_FILES = [
  { name: "01 - Kontrakt Totalentreprise NS...", type: "xls" },
  { name: "03 - 240311 Kontraktsmøte 1 - S...", type: "xls" },
  { name: "04 - 240208 Avklaringsmøte ...", type: "pdf" },
  { name: "06 - 240105 Avklaringsmøte 1 - ...", type: "pdf" },
  { name: "07 - Stortingsgata 10 - Bok 0.pdf", type: "pdf" },
  { name: "08 - 240310 Vedlegg til kontrakt.pdf", type: "pdf" },
]

const V1_FILES = [
  { name: "V31701-hydrofor-copy.pdf", type: "pdf" },
  { name: "01 - Kontrakt Totalentreprise NS...", type: "xls" },
  { name: "02 - 240108 Kontraktsforhandling.pdf", type: "pdf" },
  { name: "03 - 240311 Kontraktsmøte 1 - S...", type: "xls" },
  { name: "04 - 240208 Avklaringsmøte ...", type: "pdf" },
  { name: "05 - 240205 Møtereferat - teknisk.pdf", type: "pdf" },
  { name: "06 - 240105 Avklaringsmøte 1 - ...", type: "pdf" },
  { name: "07 - Stortingsgata 10 - Bok 0.pdf", type: "pdf" },
]

// ─── Sub-components ───────────────────────────────────────────────────────────

function ShowFilesButton({ count, expanded, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-[5px] rounded-full border border-border bg-white text-xs font-medium text-foreground hover:bg-accent/60 transition-colors cursor-pointer select-none"
    >
      Show {count} files
      {expanded ? <ChevronUp size={11} strokeWidth={2.2} /> : <ChevronDown size={11} strokeWidth={2.2} />}
    </button>
  )
}

function MainFileRow({ filename, note, noteAction = "View file" }) {
  const [open, setOpen] = useState(true)

  return (
    <div>
      <div className="flex items-center gap-2">
        <PdfFileIcon />
        <span className="flex-1 text-sm text-foreground truncate min-w-0">{filename}</span>
        <button
          onClick={() => setOpen((v) => !v)}
          className="shrink-0 p-0.5 -mr-0.5 rounded text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          aria-label={open ? "Collapse" : "Expand"}
        >
          {open ? <ChevronUp size={13} strokeWidth={2} /> : <ChevronDown size={13} strokeWidth={2} />}
        </button>
      </div>
      {open && (
        <div className="flex items-center gap-2 pl-[26px] mt-0.5">
          <span className="text-xs text-muted-foreground">{note}</span>
          <a
            href="#"
            className="text-xs text-primary hover:underline"
            onClick={(e) => e.preventDefault()}
          >
            {noteAction}
          </a>
        </div>
      )}
    </div>
  )
}

function ExtraFileRow({ name, type }) {
  return (
    <div className="flex items-center gap-2">
      <FileTypeIcon type={type} />
      <span className="text-sm text-foreground truncate min-w-0">{name}</span>
    </div>
  )
}

function ChangeSetBlock({ user, actionText, mainFilename, note, extraFiles, totalCount }) {
  const [expanded, setExpanded] = useState(true)

  return (
    <div>
      <p className="text-sm font-semibold text-foreground mb-0.5">{user}</p>
      <p className="text-sm text-muted-foreground mb-2">{actionText}</p>
      <div className="space-y-[7px]">
        <MainFileRow filename={mainFilename} note={note} />
        {expanded &&
          extraFiles.map((file, i) => (
            <ExtraFileRow key={i} name={file.name} type={file.type} />
          ))}
      </div>
      <ShowFilesButton
        count={totalCount}
        expanded={expanded}
        onToggle={() => setExpanded((v) => !v)}
      />
    </div>
  )
}

function SimpleFileRow({ name, type }) {
  return (
    <div className="flex items-center gap-2">
      <FileTypeIcon type={type} />
      <span className="text-sm text-foreground truncate min-w-0">{name}</span>
    </div>
  )
}

// ─── Panel ────────────────────────────────────────────────────────────────────

function VersionHistoryPanel({ onClose }) {
  const [v1Expanded, setV1Expanded] = useState(true)

  return (
    <div className="w-[296px] bg-white border border-border rounded-xl shadow-sm flex flex-col overflow-hidden" style={{ maxHeight: "780px" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-[11px] border-b border-border shrink-0">
        <span className="text-sm font-medium text-foreground">2 versions</span>
        <button
          onClick={onClose}
          className="flex items-center justify-center w-6 h-6 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors cursor-pointer border-0 bg-transparent"
          aria-label="Close"
        >
          <X size={14} />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="overflow-y-auto flex-1 px-4 py-4 space-y-0">
        {/* ── v1.5 ── */}
        <div>
          {/* Version label row */}
          <div className="flex items-center gap-2 mb-3">
            {/* Blue version indicator */}
            <div className="w-[15px] h-[15px] rounded-full bg-primary shrink-0 flex items-center justify-center ring-[3px] ring-primary/15">
              <div className="w-[5px] h-[5px] rounded-full bg-white" />
            </div>
            <span className="text-sm font-semibold text-foreground">v1.5</span>
            <span className="inline-flex items-center gap-1.5 ml-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              <span className="text-xs font-medium text-emerald-600">Current version</span>
            </span>
          </div>

          {/* J. Dahl — Added */}
          <ChangeSetBlock
            user="J. Dahl"
            actionText="Added 7 new files:"
            mainFilename="V31701-hydrofor-copy.pdf"
            note="Added as new version"
            extraFiles={ADDED_EXTRA_FILES}
            totalCount={7}
          />

          {/* Pencil separator */}
          <div className="flex items-center gap-2 my-4">
            <Pencil size={12} className="text-gray-400 shrink-0" strokeWidth={1.75} />
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* J. Dahl — Removed */}
          <ChangeSetBlock
            user="J. Dahl"
            actionText="Removed 7 new files:"
            mainFilename="V31701-hydrofor-copy.pdf"
            note="Removed as a file"
            extraFiles={REMOVED_EXTRA_FILES}
            totalCount={7}
          />
        </div>

        {/* ── v1.0 ── */}
        <div className="pt-5 mt-1 border-t border-border">
          <p className="text-sm font-semibold text-foreground mb-1.5">v1.0</p>
          <p className="text-sm text-muted-foreground leading-[1.5]">
            <span className="font-semibold text-foreground">Matthew Harrison-Raft</span>{" "}
            created the first version by analysing 23 files:
          </p>

          <ShowFilesButton
            count={23}
            expanded={v1Expanded}
            onToggle={() => setV1Expanded((v) => !v)}
          />

          {v1Expanded && (
            <div className="mt-2.5 space-y-[7px]">
              {V1_FILES.map((file, i) => (
                <SimpleFileRow key={i} name={file.name} type={file.type} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function VersionHistoryPage() {
  const [visible, setVisible] = useState(true)

  return (
    <div className="h-full flex items-start justify-center bg-gray-100 py-10 px-4">
      {visible ? (
        <VersionHistoryPanel onClose={() => setVisible(false)} />
      ) : (
        <div className="flex flex-col items-center gap-3 mt-16 text-muted-foreground">
          <span className="text-sm">Panel closed.</span>
          <button
            onClick={() => setVisible(true)}
            className="text-xs text-primary hover:underline cursor-pointer"
          >
            Reopen
          </button>
        </div>
      )}
    </div>
  )
}
