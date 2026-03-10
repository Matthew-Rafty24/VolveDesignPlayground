import { useState, useRef, useEffect } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Settings01Icon,
  PlusSignIcon,
  FileText,
  Home01Icon,
  MoreHorizontalIcon,
  PencilEdit01Icon,
  Delete01Icon,
} from "@hugeicons/core-free-icons"
import { cn } from "@/lib/utils"
import {
  Menu,
  MenuTrigger,
  MenuPopup,
  MenuItem,
  MenuSeparator,
} from "@/components/ui/menu"
import WelcomePage from "@/pages/WelcomePage"
import CanvasPage from "@/pages/CanvasPage"
import NotificationsPage from "@/pages/NotificationsPage"
import Notifications2Page from "@/pages/Notifications2Page"
import ProductDemoPage from "@/pages/ProductDemoPage"
import BidDetailPage from "@/pages/BidDetailPage"
import RfpAreaPage from "@/pages/RfpAreaPage"
import BidEvalPage from "@/pages/BidEvalPage"
import AlertDialogDemoPage from "@/pages/AlertDialogDemoPage"
import DeviationsPage from "@/pages/DeviationsPage"
import BidMethodologyPage from "@/pages/BidMethodologyPage"
import TenderHomePage from "@/pages/TenderHomePage"
import VersionHistoryPage from "@/pages/VersionHistoryPage"

const WELCOME_PAGE_ID = "welcome"

const initialPages = [
  { id: WELCOME_PAGE_ID, name: "Welcome", type: "welcome" },
  { id: "rfp-area-1", name: "RFP Area", type: "rfp-area" },
  { id: "bid-eval-1", name: "Bid Eval", type: "bid-eval" },
  { id: "bid-detail-1", name: "Bid Detail", type: "bid-detail" },
  { id: "notifications-1", name: "Notifications", type: "notifications" },
  { id: "notifications-2", name: "Notifications_2", type: "notifications-2" },
  { id: "product-demo-1", name: "Product Demo", type: "product-demo" },
  { id: "alert-dialog-1", name: "Alert Dialog", type: "alert-dialog" },
  { id: "bid-methodology-1", name: "Bid Methodology", type: "bid-methodology" },
  { id: "deviations-1", name: "Deviations", type: "deviations" },
  { id: "tender-home-1", name: "Tender Home", type: "tender-home" },
  { id: "version-history-1", name: "Version History", type: "version-history" },
  { id: "empty-1", name: "Empty", type: "canvas" },
  { id: "example-1", name: "Example 1", type: "canvas" },
  { id: "example-2", name: "Example 2", type: "canvas" },
]

let nextId = 3

function PageItem({ page, isActive, onSelect, onRename, onDelete }) {
  const [renaming, setRenaming] = useState(false)
  const [draftName, setDraftName] = useState(page.name)
  const inputRef = useRef(null)

  useEffect(() => {
    if (renaming && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [renaming])

  function commitRename() {
    const trimmed = draftName.trim()
    if (trimmed && trimmed !== page.name) onRename(page.id, trimmed)
    else setDraftName(page.name)
    setRenaming(false)
  }

  const pageIcon = page.id === WELCOME_PAGE_ID ? Home01Icon : FileText

  return (
    <div
      className={cn(
        "group relative flex items-center gap-2 px-3 py-1.5 rounded-md cursor-pointer select-none text-sm",
        isActive
          ? "bg-gray-100 text-gray-900 font-medium"
          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
      )}
      onClick={() => !renaming && onSelect(page.id)}
    >
      <HugeiconsIcon icon={pageIcon} size={14} className="shrink-0 text-gray-400" />

      {renaming ? (
        <input
          ref={inputRef}
          value={draftName}
          onChange={(e) => setDraftName(e.target.value)}
          onBlur={commitRename}
          onKeyDown={(e) => {
            if (e.key === "Enter") commitRename()
            if (e.key === "Escape") {
              setDraftName(page.name)
              setRenaming(false)
            }
            e.stopPropagation()
          }}
          onClick={(e) => e.stopPropagation()}
          className="flex-1 min-w-0 bg-white border border-blue-400 rounded px-1.5 py-0.5 text-xs outline-none focus:ring-1 focus:ring-blue-400"
        />
      ) : (
        <span className="flex-1 truncate">{page.name}</span>
      )}

      {!renaming && page.id !== WELCOME_PAGE_ID && (
        <div onClick={(e) => e.stopPropagation()}>
          <Menu>
            <MenuTrigger
              className={cn(
                "flex items-center justify-center w-5 h-5 rounded opacity-0 group-hover:opacity-100 hover:bg-gray-200 transition-opacity border-0 bg-transparent outline-none focus:outline-none cursor-pointer",
              )}
            >
              <HugeiconsIcon icon={MoreHorizontalIcon} size={13} className="text-gray-500" />
            </MenuTrigger>
            <MenuPopup side="right" align="start" sideOffset={6} className="w-36 text-xs">
              <MenuItem
                className="flex items-center gap-2 text-xs"
                onClick={() => setRenaming(true)}
              >
                <HugeiconsIcon icon={PencilEdit01Icon} size={13} />
                Rename
              </MenuItem>
              <MenuSeparator />
              <MenuItem
                className="flex items-center gap-2 text-xs text-red-600 data-highlighted:bg-red-50 data-highlighted:text-red-600"
                onClick={() => onDelete(page.id)}
              >
                <HugeiconsIcon icon={Delete01Icon} size={13} />
                Delete
              </MenuItem>
            </MenuPopup>
          </Menu>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [pages, setPages] = useState(initialPages)
  const [activePageId, setActivePageId] = useState(WELCOME_PAGE_ID)
  const [showSettings, setShowSettings] = useState(false)

  const activePage = pages.find((p) => p.id === activePageId) ?? pages[0]

  function addPage() {
    const id = `page-${++nextId}`
    const name = `Page ${nextId}`
    const newPage = { id, name, type: "canvas" }
    setPages((prev) => [...prev, newPage])
    setActivePageId(id)
  }

  function renamePage(id, newName) {
    setPages((prev) => prev.map((p) => (p.id === id ? { ...p, name: newName } : p)))
  }

  function deletePage(id) {
    setPages((prev) => {
      const next = prev.filter((p) => p.id !== id)
      if (activePageId === id) {
        setActivePageId(next[next.length - 1]?.id ?? WELCOME_PAGE_ID)
      }
      return next
    })
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="flex flex-col w-56 shrink-0 bg-white border-r border-gray-200">
        {/* App title */}
        <div className="px-4 py-4 border-b border-gray-100">
          <h1 className="text-sm font-semibold text-gray-900 tracking-tight">
            Design Playground
          </h1>
        </div>

        {/* Pages list */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-3 space-y-0.5">
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              Pages
            </span>
            <button
              onClick={addPage}
              className="flex items-center justify-center w-5 h-5 rounded border-0 bg-transparent outline-none focus:outline-none hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
              title="Add page"
            >
              <HugeiconsIcon icon={PlusSignIcon} size={13} />
            </button>
          </div>

          {pages.map((page) => (
            <PageItem
              key={page.id}
              page={page}
              isActive={page.id === activePageId}
              onSelect={setActivePageId}
              onRename={renamePage}
              onDelete={deletePage}
            />
          ))}
        </div>

        {/* Settings */}
        <div className="border-t border-gray-100 px-2 py-3">
          <button
            onClick={() => setShowSettings((v) => !v)}
            className={cn(
              "flex items-center gap-2 w-full px-3 py-1.5 rounded-md text-sm transition-colors border-0 bg-transparent outline-none focus:outline-none cursor-pointer",
              showSettings
                ? "bg-gray-100 text-gray-900"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            <HugeiconsIcon icon={Settings01Icon} size={14} />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* Main canvas */}
      <main className="flex-1 overflow-auto">
        {showSettings ? (
          <SettingsPanel />
        ) : activePage?.type === "welcome" ? (
          <WelcomePage />
        ) : activePage?.type === "notifications" ? (
          <div className="h-full p-2">
            <NotificationsPage />
          </div>
        ) : activePage?.type === "notifications-2" ? (
          <div className="h-full p-2">
            <Notifications2Page />
          </div>
        ) : activePage?.type === "product-demo" ? (
          <ProductDemoPage />
        ) : activePage?.type === "rfp-area" ? (
          <div className="h-full">
            <RfpAreaPage />
          </div>
        ) : activePage?.type === "bid-eval" ? (
          <div className="h-full p-2">
            <BidEvalPage />
          </div>
        ) : activePage?.type === "alert-dialog" ? (
          <AlertDialogDemoPage />
        ) : activePage?.type === "bid-detail" ? (
          <div className="h-full">
            <BidDetailPage />
          </div>
        ) : activePage?.type === "bid-methodology" ? (
          <div className="h-full">
            <BidMethodologyPage />
          </div>
        ) : activePage?.type === "deviations" ? (
          <div className="h-full overflow-auto">
            <DeviationsPage />
          </div>
        ) : activePage?.type === "tender-home" ? (
          <div className="h-full">
            <TenderHomePage />
          </div>
        ) : activePage?.type === "version-history" ? (
          <div className="h-full">
            <VersionHistoryPage />
          </div>
        ) : (
          <CanvasPage page={activePage} />
        )}
      </main>
    </div>
  )
}

function SettingsPanel() {
  return (
    <div className="flex flex-col items-center justify-center min-h-full px-8 py-16">
      <div className="w-full max-w-md">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Settings</h2>
        <p className="text-sm text-gray-500 mb-8">Configure your playground preferences.</p>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-900">Dark mode</p>
              <p className="text-xs text-gray-500">Switch to a dark interface</p>
            </div>
            <div className="w-10 h-5 bg-gray-200 rounded-full cursor-not-allowed opacity-50" />
          </div>
          <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl">
            <div>
              <p className="text-sm font-medium text-gray-900">Grid overlay</p>
              <p className="text-xs text-gray-500">Show layout grid on canvas</p>
            </div>
            <div className="w-10 h-5 bg-gray-200 rounded-full cursor-not-allowed opacity-50" />
          </div>
        </div>
      </div>
    </div>
  )
}
