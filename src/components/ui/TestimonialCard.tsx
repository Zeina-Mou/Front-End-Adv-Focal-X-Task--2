import type { Testimonial } from "../../data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  return (
    <div className="testimonial-card">

      <div className="testimonial-card__avatar">
        <img src={testimonial.image} alt={testimonial.name} />
      </div>

      <h3 className="testimonial-card__name">{testimonial.name}</h3>

      <div className="testimonial-card__stars">
        <img
          src="/public/assets/icons/stars.svg"
          alt={`${testimonial.rating} stars`}
        />
      </div>

      <p className="testimonial-card__review">{testimonial.review}</p>

    </div>
  );
};

export default TestimonialCard;