import '@fontsource/preahvihear/latin-400.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import 'lenis/dist/lenis.css'
import './globals.css'

const title = 'Aman Kumar | Frontend Developer'
const description = 'Aman Kumar - Frontend Developer specializing in HTML, CSS, JavaScript, React, and building beautiful, responsive web experiences. B.Tech CSE at Galgotias University.'

export const metadata = {
  metadataBase: new URL('https://amankumar.online'),
  title, description,
  authors: [{ name: 'Aman Kumar' }],
  icons: { icon: '/favicon.svg' },
  keywords: 'Aman Kumar, Frontend Developer, HTML, CSS, JavaScript, React, Web Development, UI/UX, Portfolio',
  openGraph: { title, description: 'Crafting beautiful and interactive web experiences', type: 'website', images: ['/developer.webp'] },
}

export const viewport = { themeColor: '#11071f' }

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>
}
