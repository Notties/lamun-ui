import {
  ASIDE_STORAGE_KEY,
  DEFAULT_OPEN_GROUPS,
  PATH_WITHOUT_ASIDE,
  SIDEBAR_GROUPS_KEY,
  SIDEBAR_STORAGE_KEY,
} from "@/components/docs/sidebar-state"
import { InlineScript } from "@/components/inline-script"
import { routing } from "@/i18n/routing"
import { groupsOfPath, navGroupIds } from "@/lib/docs/nav"

// Runs before the sidebar is parsed, so the saved state shows from the first
// paint instead of snapping into place once React reads it:
// - a sidebar or page panel saved as closed marks <html> (see the rules in
//   app/globals.css);
// - every section and folder that wasn't left open gets a <style> that hides
//   its links, except the ones of the current page. The nav removes it once React
//   matches.
// The same style keeps the panel's place empty on the page without one. Pages
// go by their path without the language: "/th/theme" is "/theme" here.
const script = `try{var d=document.documentElement;if(localStorage.getItem(${JSON.stringify(
  SIDEBAR_STORAGE_KEY
)})==="closed")d.dataset.sidebar="closed";if(localStorage.getItem(${JSON.stringify(
  ASIDE_STORAGE_KEY
)})==="closed")d.dataset.aside="closed"}catch(e){}(function(){var o=[],c="";try{var v=JSON.parse(localStorage.getItem(${JSON.stringify(
  SIDEBAR_GROUPS_KEY
)})||${JSON.stringify(DEFAULT_OPEN_GROUPS)});if(Array.isArray(v))o=v}catch(e){}var p=location.pathname.replace(/^\\/(${routing.locales.join(
  "|"
)})(?=\\/|$)/,"")||"/";var a=${JSON.stringify(groupsOfPath)}[p]||[];${JSON.stringify(navGroupIds)}.forEach(function(x){if(a.indexOf(x)<0&&o.indexOf(x)<0)c+='[data-nav-group="'+x+'"] [data-slot="collapsible-content"]{display:none}[data-nav-group="'+x+'"] [data-nav-chevron]{rotate:none}'});if(p===${JSON.stringify(
  PATH_WITHOUT_ASIDE
)})c+="[data-docs-aside]{display:none!important}[data-docs-page]{margin-inline-end:0!important}";if(c){var s=document.createElement("style");s.id="sidebar-groups-prepaint";s.textContent=c;document.head.appendChild(s)}})()`

export function SidebarScript() {
  return <InlineScript html={script} />
}
