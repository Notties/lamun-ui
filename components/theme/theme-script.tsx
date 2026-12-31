import { InlineScript } from "@/components/inline-script"
import { THEME_STORAGE_KEY } from "@/lib/theme-vars"

// Applies the theme saved on /theme before the first paint, so returning
// visitors never see the default flash first.
const script = `(function(){try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})||"null");if(s&&s.vars){var r=document.documentElement.style;for(var k in s.vars)if(k.indexOf("--")===0)r.setProperty(k,s.vars[k])}}catch(e){}})()`

export function ThemeScript() {
  return <InlineScript html={script} />
}
