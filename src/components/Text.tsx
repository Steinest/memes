import { useState, useRef, useEffect } from 'react';

interface TextProps {
  id: string;
  text: string;
  x: number;
  y: number;
  onChange: (id: string, newText: string) => void;
  onPositionChange: (id: string, x: number, y: number) => void;
  onRemove?: (id: string) => void;
}

const Text = ({ id, text, x, y, onChange, onPositionChange, onRemove }: TextProps) => {
  const [editMode, setEditMode] = useState(false);
  const [val, setVal] = useState(text);
  const [isDragging, setIsDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const divRef = useRef<HTMLDivElement>(null);

  // Синхронизация внешнего текста
  useEffect(() => {
    setVal(text);
  }, [text]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDragging(true);
    setOffset({
      x: e.clientX - x,
      y: e.clientY - y,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      const newX = e.clientX - offset.x;
      const newY = e.clientY - offset.y;
      onPositionChange(id, newX, newY);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, offset, x, y]);

  const handleDoubleClick = () => setEditMode(true);

  const handleBlur = () => {
    setEditMode(false);
    if (val.trim() !== '') onChange(id, val);
    else onChange(id, 'Text');
  };

  return (
    <div
      ref={divRef}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        cursor: isDragging ? 'grabbing' : 'grab',
        userSelect: 'none',
        background: 'rgba(0,0,0,0.6)',
        color: 'white',
        padding: '4px 8px',
        borderRadius: '8px',
        fontSize: '1.5rem',
        fontWeight: 'bold',
        whiteSpace: 'nowrap',
      }}
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
    >
      {editMode ? (
        <input
          type="text"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onBlur={handleBlur}
          autoFocus
          style={{ fontSize: '1.5rem' }}
        />
      ) : (
        <>
          {val}
          {onRemove && (
            <button
              style={{ marginLeft: '8px', background: 'red', color: 'white', border: 'none', borderRadius: '50%', width: '20px', cursor: 'pointer' }}
              onClick={(e) => { e.stopPropagation(); onRemove(id); }}
            >
              ✕
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Text;