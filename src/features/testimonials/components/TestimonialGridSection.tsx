import type { Testimonial as TestimonialType } from "@/features/testimonials/model/testimonials.types";
import Testimonial from "@/features/testimonials/components/testimonial/Testimonial";

interface Props {
  testimonials: TestimonialType[];
}

export default function TestimonialGridSection({ testimonials }: Props) {
  return (
    <section>
      <h1 className="sr-only">Testimonials</h1>
      <div className="grid grid-cols-1 gap-x-8 gap-y-8 px-9 py-18 md:grid-cols-2 xl:grid-cols-4 xl:gap-y-6 md:[&>*:first-child]:col-span-2 md:[&>*:nth-child(4)]:col-span-2 md:[&>*:nth-child(5)]:col-span-2 xl:[&>*:nth-child(5)]:col-span-1 xl:[&>*:nth-child(5)]:-col-start-2 xl:[&>*:nth-child(5)]:row-span-2 xl:[&>*:nth-child(5)]:row-start-1">
        {testimonials.map((testimonial) => {
          return <Testimonial key={testimonial.name} {...testimonial} />;
        })}
      </div>
    </section>
  );
}
