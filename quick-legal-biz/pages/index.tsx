import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex items-center justify-center bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-600">🚀 Quick Legal Biz is running!</h1>
      </main>
      <Footer />
    </div>
  )
}
