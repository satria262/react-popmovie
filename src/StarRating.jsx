import { useState } from "react";
// import PropTypes from "prop-types"

const ContainerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const ContainerStarStyle = {
  display: "flex",
};

const TextStyle = {
  lineHeight: "1",
  margin: 0,
};

const StarStyle = {
  width: "48px",
  height: "48px",
  display: "block",
  cursor: "<pointer></pointer>",
};

function Star({ onRate, full, onHoverIn, onHoverOut }) {
  return (
    <span 
    style={StarStyle} 
    role="button" 
    onClick={onRate}
    onMouseOver={onHoverIn}
    onMouseOut={onHoverIn}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="#00000000"
        stroke="#fcc419"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    </span>
  );
}

// StarRating.propTypes = {
//   max: PropTypes.number,
//   color: PropTypes.string,
//   size: PropTypes.number,
// }

export default function StarRating({ max = 5 }) {
    const [rating, setRating] = useState(0)
    const [tempRating, setTempRating] = useState(0)

    function handleRating(rating) {
        setRating(rating)
    }

  return (
    <div style={ContainerStyle}>
      <div style={ContainerStarStyle}>
        {Array.from({ length: max }, (_, i) => (
          <Star 
          key={i} 
          onRate={() => handleRating(i + 1)}
          full={tempRating ? tempRating >= i + 1 : rating >= i + 1}
          onHoverIn={() => setTempRating(i + 1)}
          onHoverOut={() => setTempRating(0)}
         />
        ))}
      </div>
      <p style={TextStyle}>{tempRating || rating || ''} stars</p>
    </div>
  );
}
