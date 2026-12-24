import { useEffect, useState } from "react";
import { REVIEWS, type Review } from "../content/reviews";
import { pickRandom } from "../utils/pickRandom";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

/** Chosen in the browser, because the pre-rendered HTML is the same for everyone. */
export const RandomReview = () => {
  const [review, setReview] = useState<Review | undefined>();
  useEffect(() => setReview(pickRandom(REVIEWS, Math.random())), []);

  return (
    <figure className="tw:bg-blush rounded p-3 mb-3 tw:min-h-28">
      {review && (
        <>
          <blockquote className="mb-1">“{review.review}”</blockquote>
          <figcaption className="small d-flex flex-wrap align-items-center gap-2">
            <ExternalLink href={review.link} className="text-secondary">
              — {review.name}, {review.source}
            </ExternalLink>
            <span className="d-inline-flex tw:text-amber-500">
              {[1, 2, 3, 4, 5].map((star) => <Icon key={star} name="star" />)}
            </span>
          </figcaption>
        </>
      )}
    </figure>
  );
};
