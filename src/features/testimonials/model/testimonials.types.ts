import type { VariantProps } from "class-variance-authority";
import type { containerStyles } from "@/features/testimonials/components/testimonial/testimonial.styles";

type Variant = NonNullable<VariantProps<typeof containerStyles>["variant"]>;

export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  title: string;
  quote: string;
  variant: Variant;
}
