import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <AppRoutes />
      </main>
      <Footer />
    </>
  )
}

export default App