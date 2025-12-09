import React from 'react';
import { Star } from 'lucide-react';

// maxStars: o número total de estrelas a serem exibidas (geralmente 5)
// rating: a nota média do produto (ex: 3.9)
// size: tamanho dos ícones
// color: cor das estrelas
function RatingStars({ rating, maxStars = 5, size = 18, color = '#f5b800' }) {
  // Cria um array de 'maxStars' elementos para iterar
  const stars = Array.from({ length: maxStars }, (_, index) => {
    // Calcula o valor de cada estrela (1, 2, 3, 4, 5)
    const starValue = index + 1;
    
    // Condição para preencher a estrela:
    // Se a estrela atual (starValue) for menor ou igual à média (rating), ela é preenchida.
    // Ex: Se rating for 3.9:
    // Star 1 (value 1) <= 3.9 -> preenche
    // Star 2 (value 2) <= 3.9 -> preenche
    // Star 3 (value 3) <= 3.9 -> preenche
    // Star 4 (value 4) <= 3.9 -> NÃO preenche (4 > 3.9)
    // Star 5 (value 5) <= 3.9 -> NÃO preenche (5 > 3.9)
    const isFilled = starValue <= rating;

    return (
      <Star 
        key={index}
        size={size}
        color={color}
        fill={isFilled ? color : 'none'} // Preenche se isFilled for true
        strokeWidth={2} // Ajusta a espessura do contorno (opcional)
        style={{ marginRight: '2px' }} // Espaço entre as estrelas
      />
    );
  });

  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {stars}
    </div>
  );
}

export default RatingStars;