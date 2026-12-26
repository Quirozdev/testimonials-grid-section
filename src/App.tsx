import Testimonial from "@/features/testimonials/components/Testimonial";
import { TESTIMONIALS } from "@/features/testimonials/constants/testimonials.const";

function App() {
  return (
    <main>
      <section className="grid grid-cols-1 px-9 py-18">
        {TESTIMONIALS.map((testimonial) => {
          return <Testimonial key={testimonial.name} {...testimonial} />;
        })}
      </section>
    </main>
  );
}

export default App;
