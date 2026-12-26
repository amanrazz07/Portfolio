import '@fontsource-variable/manrope'
import '@fontsource-variable/space-grotesk'
import 'lenis/dist/lenis.css'
import './globals.css'

const title = 'Aman Kumar — Software Developer'
const description = 'Computer Science Engineering student at Galgotias University building software with React, Java and machine learning. Explore my work, experience and skills.'

export const metadata = {
  metadataBase: new URL('https://amankumar.online'),
  title, description,
  authors: [{ name: 'Aman Kumar' }],
  icons: { icon: '/favicon.svg' },
  openGraph: { title, description, type: 'website', images: ['/horizon.webp'] },
}

export const viewport = { themeColor: '#030409' }

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>
}
