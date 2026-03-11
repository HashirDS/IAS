import type { AppProps } from 'next/app'
import '../styles/globals.css'
import '../styles/dashboard.css'
import '../styles/chatbot.css'
import '../styles/upgrade.css'

export default function App({ Component, pageProps }: AppProps) {
    return <Component {...pageProps} />
}
