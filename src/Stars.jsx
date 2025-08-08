import { useState } from 'react';
import { FaStar } from 'react-icons/fa';

const createArray = length => [...Array(length)];

function StarsComponent({totalStars = 5}) {
  const [selected, setSelected] = useState(0)

  return (
    <div style={styles.wrapper}>
      <h1>Thank you for choosing our company</h1>
      <h2 style={styles.title}>Rate us:</h2>
      <div style={styles.starContainer}>
        {createArray(totalStars).map((_, i) => (
        <Star 
        key={i}
        
        selected={selected > i}
        onSelect={() => setSelected(i + 1)}/>
      ))}
      </div>
      <p style={styles.ratingText}>{selected} out of {totalStars}</p>
    </div>
  )
}

const Star = ({selected = false, onSelect= f => f}) => (
  <FaStar
  color={selected ? '#FFD700' : '#ccc'} 
  size={32}
  onClick={onSelect}
  style={styles.star}
  />
)


const styles = {
  wrapper: {
    textAlign: 'center',
    marginTop: '3rem',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    marginBottom: '1rem',
  },
  starContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
  },
  star: {
    transition: 'transform 0.2s ease',
  },
  ratingText: {
    marginTop: '1rem',
    color: '#444',
    fontSize: '1.1rem',
  }
};

export default StarsComponent;