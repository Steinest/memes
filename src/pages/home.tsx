import { useEffect, useState } from 'react'
import { Container, Row, Spinner, Alert } from 'react-bootstrap'
import Card from '../components/Card'
import { getAllMemes, Meme } from '../api/memes'

const Home = () => {
  const [memes, setMemes] = useState<Meme[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getAllMemes()
      .then((data) => {
        if (data?.data?.memes?.length) {
          setMemes(data.data.memes.slice(0, 24))
        } else {
          setError('Нет данных')
        }
      })
      .catch((err) => {
        console.error(err)
        setError('Ошибка загрузки: ' + err.message)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner animation="border" className="m-5" />
  if (error) return <Alert variant="danger">{error}</Alert>

  return (
    <Container fluid className="mt-4">
      <h1 className="text-center mb-4">MemeApp</h1>
      <Row className="justify-content-center g-3">
        {memes.map((meme) => (
          <Card key={meme.id} meme={meme} />
        ))}
      </Row>
    </Container>
  )
}

export default Home