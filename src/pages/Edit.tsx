import { useSearchParams } from 'react-router-dom'
import { useRef, useState } from 'react'
import { Button, Container, Alert } from 'react-bootstrap'
import { toJpeg } from 'html-to-image'
import Text from '../components/Text'

interface TextItem {
  id: string
  text: string
  x: number
  y: number
}

const Edit = () => {
  const [searchParams] = useSearchParams()
  const memeUrl = searchParams.get('url')
  const memeName = searchParams.get('name')

  const [texts, setTexts] = useState<TextItem[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  const addText = () => {
    const newId = Date.now().toString()
    setTexts((prev) => [...prev, { id: newId, text: 'New Text', x: 50, y: 50 }])
  }

  const updateText = (id: string, newText: string) => {
    setTexts((prev) => prev.map((t) => (t.id === id ? { ...t, text: newText } : t)))
  }

  const updatePosition = (id: string, x: number, y: number) => {
    setTexts((prev) => prev.map((t) => (t.id === id ? { ...t, x, y } : t)))
  }

  const removeText = (id: string) => {
    setTexts((prev) => prev.filter((t) => t.id !== id))
  }

  const downloadMeme = async () => {
    if (!containerRef.current) return
    try {
      const dataUrl = await toJpeg(containerRef.current, { quality: 0.95 })
      const link = document.createElement('a')
      link.download = `${memeName || 'meme'}.jpg`
      link.href = dataUrl
      link.click()
    } catch (error) {
      console.error('Ошибка сохранения:', error)
    }
  }

  if (!memeUrl) {
    return <Alert variant="warning">Мем не найден. Вернитесь на главную.</Alert>
  }

  return (
    <Container className="my-4 text-center">
      <h2>Редактирование: {memeName}</h2>
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          display: 'inline-block',
          maxWidth: '100%',
          margin: '20px auto',
          border: '1px solid #ccc',
          borderRadius: '8px',
          overflow: 'hidden',
          backgroundColor: '#000',
        }}
      >
        <img src={memeUrl} alt={memeName || 'meme'} style={{ maxWidth: '100%', height: 'auto', display: 'block' }} />
        {texts.map((text) => (
          <Text
            key={text.id}
            id={text.id}
            text={text.text}
            x={text.x}
            y={text.y}
            onChange={updateText}
            onPositionChange={updatePosition}
            onRemove={removeText}
          />
        ))}
      </div>
      <div className="mt-3 d-flex gap-2 justify-content-center">
        <Button variant="success" onClick={downloadMeme}>
          Скачать как JPG
        </Button>
        <Button variant="primary" onClick={addText}>
          + Добавить текст
        </Button>
      </div>
    </Container>
  )
}

export default Edit