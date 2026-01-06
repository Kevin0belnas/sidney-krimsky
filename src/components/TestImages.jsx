import React, { useEffect } from 'react';

const TestImages = () => {
  useEffect(() => {
    console.log('Testing image paths...');
    
    // Test all image paths
    for (let i = 1; i <= 5; i++) {
      const img = new Image();
      img.onload = () => console.log(`✅ Image /assets/book${i}.jpg loaded successfully`);
      img.onerror = () => console.log(`❌ Image /assets/book${i}.jpg failed to load`);
      img.src = `/assets/book${i}.jpg`;
    }
  }, []);

  return (
    <div className="fixed bottom-4 right-4 bg-red-500 text-white p-4 rounded-lg z-50">
      <h3>Image Test:</h3>
      <div className="flex gap-2 mt-2">
        {[1,2,3,4,5].map(id => (
          <div key={id} className="text-center">
            <img 
              src={`/assets/book${id}.jpg`}
              alt={`Book ${id}`}
              className="w-16 h-20 object-cover border"
              onLoad={() => console.log(`Manual test: Book ${id} loaded`)}
              onError={(e) => console.log(`Manual test: Book ${id} failed - ${e.target.src}`)}
            />
            <div className="text-xs mt-1">Book {id}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestImages;