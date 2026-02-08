// import { useState } from "react";

// export default function PhotoGrid({ photos }) {
//   const [selectedPhoto, setSelectedPhoto] = useState(null);

//   return (
//     <>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//         {photos.map((src, index) => (
//           <div key={index} className="w-full h-64 flex items-center justify-center overflow-hidden">
//             <img
//               src={src}
//               alt={`Photo ${index + 1}`}
//               className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
//               onClick={() => setSelectedPhoto(src)}
//             />
//           </div>
//         ))}
//       </div>
//     </>
//     );
// };

"use client";

import { useState } from "react";

export default function PhotoGrid({ photos }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
        {photos.map((photo, index) => (
          <div
            // the grid item
            key={index}
            className="w-full h-auto flex items-center justify-center overflow-hidden cursor-pointer aspect-square"
            onClick={() => setSelected(photo)}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              className="object-cover w-full h-full hover:brightness-80"
            />
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <div className="xl:w-1/2 xl:h-auto aspect-square flex-col items-start justify-start bg-white p-8">
            <img
              src={selected.src}
              alt={selected.caption}
              className="object-contain h-7/8 w-full max-w-full"
            />
            <div className="text-black text-sm mt-4 text-center whitespace-pre-line">
              {selected.caption}
            </div>
          </div>
          
        </div>
      )}
    </>
  );
}
