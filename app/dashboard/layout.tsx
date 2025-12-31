
import Link from 'next/link'
 
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <nav>
         <h1>Layout Main</h1>
        </nav>
        {children}
      </body>
    </html>
  )
}