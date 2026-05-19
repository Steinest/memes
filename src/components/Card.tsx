import { Card as BSCard, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Meme } from '../api/memes';

interface CardProps {
  meme: Meme;
}

const Card = ({ meme }: CardProps) => {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/edit?url=${encodeURIComponent(meme.url)}&name=${encodeURIComponent(meme.name)}`);
  };

  return (
    <BSCard style={{ width: '18rem', margin: '1rem', cursor: 'pointer' }} onClick={handleEdit}>
      <BSCard.Img
        variant="top"
        src={meme.url}
        style={{ height: '200px', objectFit: 'cover' }}
        onError={(e) => { console.error('Failed to load image:', meme.url); e.currentTarget.src = 'https://placehold.co/300x200?text=Error'; }}
      />
      <BSCard.Body>
        <BSCard.Title>{meme.name}</BSCard.Title>
        <Button variant="primary">Редактировать</Button>
      </BSCard.Body>
    </BSCard>
  );
};

export default Card;