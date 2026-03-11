const StarRating = ({ rating }) => {
  // Function to render the stars based on the rating value
  const renderStars = () => {
    const stars = [];
    // Iterate for the number of stars (5 for a typical 5-star rating)
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        // If the current star index is less than or equal to the rating, show a filled star
        stars.push(<h1 key={i} className="text-yellow-400">&#9733;</h1>); // Unicode character for a filled star
      } else {
        // Otherwise, show an empty star
        stars.push(<h1 key={i} className="text-yellow-400">&#9734;</h1>); // Unicode character for an empty star
      }
    }
    return stars;
  };

  return <div className="flex space-x-2 text-4xl">{renderStars()}</div>;
};

export default StarRating;
