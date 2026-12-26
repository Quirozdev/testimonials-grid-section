import TestimonialGridSection from "@/features/testimonials/components/TestimonialGridSection";
import { TESTIMONIALS } from "@/features/testimonials/constants/testimonials.const";

function App() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-6xl place-items-center">
      <TestimonialGridSection testimonials={TESTIMONIALS} />
    </main>
  );
}

export default App;
