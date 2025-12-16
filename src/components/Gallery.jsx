
import React from 'react';

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function Gallery({ gallerySections, galleryQuotes, collageStyles, randomize }) {
  return (
    <div className="w-full flex flex-col items-center mt-16 mb-24 gap-14 font-montserrat">
      {/* Google Fonts import for Montserrat */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap');
        .font-montserrat { font-family: 'Montserrat', Arial, sans-serif; }
      `}</style>
      <h2 className="text-4xl font-extrabold text-pink-400 mb-8 tracking-wide drop-shadow-lg" style={{letterSpacing: '2px'}}>Gallery</h2>
      {gallerySections.map((section, idx) => {
        // Odd rows: quote left, images right; Even rows: images left, quote right
        const isOddRow = idx % 2 === 0;
        const flexRow = isOddRow ? 'md:flex-row' : 'md:flex-row-reverse';
        const quoteBlock = (
          <div
            className="text-xl md:text-2xl font-semibold text-pink-300 text-center mb-4 select-none md:w-1/3 w-full px-4"
            style={{
              textShadow: '0 2px 8px #1e1e28',
              fontWeight: 600,
              minWidth: '180px',
              fontFamily: 'Montserrat, Arial, sans-serif',
              background: 'rgba(245, 194, 231, 0.08)',
              borderRadius: '1.5rem',
              padding: '1.2rem 0.5rem',
              marginBottom: '0.5rem',
              boxShadow: '0 2px 16px 0 #f5c2e755',
              transform: randomize ? `rotate(${getRandomInt(-3, 3)}deg)` : undefined,
            }}
          >
            {galleryQuotes[idx]}
          </div>
        );
        const imagesBlock = (
          <div
            className="relative flex flex-wrap justify-center items-center gap-4 md:w-2/3 w-full py-4 min-h-[200px]"
            style={{
              background: 'rgba(30, 30, 40, 0.13)',
              borderRadius: '1.5rem',
              boxShadow: '0 2px 24px 0 #a6adc8aa',
              position: 'relative',
              minHeight: '200px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              transform: randomize ? `rotate(${getRandomInt(-2, 2)}deg)` : undefined,
            }}
          >
            {section.map((img, i) => {
              // Randomize image size and margin for more playful look
              const width = randomize ? getRandomInt(90, 120) : 100;
              const height = randomize ? getRandomInt(120, 150) : 140;
              const margin = randomize ? getRandomInt(4, 16) : 8;
              return (
                <img
                  key={img}
                  src={img}
                  alt={`Gallery ${idx + 1} - ${i + 1}`}
                  className="rounded-xl border-4 border-white object-cover transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 hover:shadow-pink-200"
                  style={{
                    width: `${width}px`,
                    height: `${height}px`,
                    transform: `rotate(${collageStyles[idx][i]?.rotate || 0}) scale(1)` + (randomize ? ` rotate(${getRandomInt(-8, 8)}deg)` : ''),
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    position: 'relative',
                    margin: `${margin}px`,
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = `rotate(${collageStyles[idx][i]?.rotate || 0}) scale(1.13)` + (randomize ? ` rotate(${getRandomInt(-8, 8)}deg)` : '')}
                  onMouseLeave={e => e.currentTarget.style.transform = `rotate(${collageStyles[idx][i]?.rotate || 0}) scale(1)` + (randomize ? ` rotate(${getRandomInt(-8, 8)}deg)` : '')}
                />
              );
            })}
          </div>
        );
        return (
          <div
            key={idx}
            className={`w-full flex flex-col md:flex-row items-center justify-center gap-8`}
          >
            {isOddRow ? (
              <>
                {quoteBlock}
                {imagesBlock}
              </>
            ) : (
              <>
                {imagesBlock}
                {quoteBlock}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Gallery;
