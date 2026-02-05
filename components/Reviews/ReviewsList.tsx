import ReviewItem from "./ReviewItem";
import { Review } from "./types";

interface ReviewsListProps {
  reviews?: Review[];
}

const mockReviews: Review[] = [
  {
    id: 1,
    name: "Alex Daewn",
    rating: 4,
    time: "4 months ago",
    comment:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
  },
  {
    id: 2,
    name: "Alex Daewn",
    rating: 4,
    time: "4 months ago",
    comment:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
  },
  {
    id: 3,
    name: "Alex Daewn",
    rating: 4,
    time: "4 months ago",
    comment:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
  },
  {
    id: 4,
    name: "Alex Daewn",
    rating: 4,
    time: "4 months ago",
    comment:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
  },
];

const ReviewsList: React.FC<ReviewsListProps> = ({
  reviews = mockReviews,
}) => {
  return (
    <div className="w-3/4 mx-auto">
      {reviews.map((review) => (
        <ReviewItem key={review.id} review={review} />
      ))}

      <div className="flex justify-center mt-8">
        <button className="px-6 py-2 text-sm rounded-full border border-[#D8A27B] text-[#D8A27B] hover:bg-[#D8A27B] hover:text-white transition">
          View More Comments
        </button>
      </div>
    </div>
  );
};

export default ReviewsList;
