import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex items-center justify-center bg-gray-100">
        <h1 className="text-3xl font-semibold text-green-600">📄 About Quick Legal Biz</h1>
      </main>
      <Footer />
    </div>
  )
}
