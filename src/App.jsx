import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

// página única: todas as seções ficam na Home
export default function App() {
  return (
    <Layout>
      <Home />
    </Layout>
  )
}
