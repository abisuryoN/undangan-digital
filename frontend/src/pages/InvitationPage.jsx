import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { getInvitation } from '../api/invitation'
import { sanitizePlain } from '../utils/sanitize'
import RomanticTemplate from '../templates/RomanticTemplate'
import ModernTemplate from '../templates/ModernTemplate'
import ElegantTemplate from '../templates/ElegantTemplate'
import RusticTemplate from '../templates/RusticTemplate'
import MinimalistTemplate from '../templates/MinimalistTemplate'
import NotFound from '../components/NotFound'

const TEMPLATES = {
  romantic: RomanticTemplate,
  modern: ModernTemplate,
  elegant: ElegantTemplate,
  rustic: RusticTemplate,
  minimalist: MinimalistTemplate,
}

export default function InvitationPage() {
  const { slug } = useParams()
  const [searchParams] = useSearchParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  // Sanitize guest name from query parameter
  const rawGuestName = searchParams.get('to')
  const guestName = rawGuestName ? sanitizePlain(decodeURIComponent(rawGuestName)) : ''

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await getInvitation(slug)
        if (response.success && response.data) {
          setData(response.data)
          // Update page title
          document.title = `Undangan Pernikahan ${response.data.nama_pengantin_pria} & ${response.data.nama_pengantin_wanita}`
        } else {
          setNotFound(true)
        }
      } catch (error) {
        console.error('Failed to fetch invitation:', error)
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchData()
    }
  }, [slug])

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Memuat undangan...</p>
      </div>
    )
  }

  if (notFound || !data) {
    return <NotFound />
  }

  const TemplateComponent = TEMPLATES[data.template] || TEMPLATES.romantic

  return <TemplateComponent data={data} guestName={guestName} />
}
