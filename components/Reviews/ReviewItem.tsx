import StarRating from "./StarRating";
import { Review } from "./types";

interface ReviewItemProps {
  review: Review;
}

const ReviewItem: React.FC<ReviewItemProps> = ({ review }) => {
  return (
   <div className="w-full">
  <div className=" border-b border-gray-200 py-6 my-3">
    <div className="flex justify-between items-start">
      <div className="flex gap-2 items-center">
        <h4 className="text-sm font-semibold text-gray-900">
          {review.name}
        </h4>
        <StarRating rating={review.rating} />
      </div>

      <span className="text-xs text-gray-400 whitespace-nowrap">
        {review.time}
      </span>
    </div>

    <p className="mt-3 text-sm text-gray-600 leading-relaxed">
      {review.comment}
    </p>
  </div>
</div>


  );
};

export default ReviewItem;
