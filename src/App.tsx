import Testimonial from "@/features/testimonials/components/testimonial/Testimonial";
import { TESTIMONIALS } from "@/features/testimonials/constants/testimonials.const";

function App() {
  return (
    <main>
      <section className="grid grid-cols-1 gap-x-8 gap-y-8 px-9 py-18 xl:gap-y-6">
        {TESTIMONIALS.map((testimonial) => {
          return <Testimonial key={testimonial.name} {...testimonial} />;
        })}
      </section>
    </main>
  );
}

export default App;
