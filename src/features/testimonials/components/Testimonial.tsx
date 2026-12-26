import PatternQuotationBg from "@/assets/images/bg-pattern-quotation.svg";
import type { Testimonial } from "@/features/testimonials/model/testimonials.types";

type Props = Testimonial;

export default function Testimonial({
  name,
  role,
  avatar,
  title,
  quote,
  isHighlighted,
}: Props) {
  return (
    <article className="relative flex flex-col gap-y-4 rounded-lg bg-purple-500 p-8 shadow-[40px_60px_50px_-47px_rgba(72,85,106,0.24)]">
      {isHighlighted && (
        <img
          src={PatternQuotationBg}
          alt=""
          className="absolute top-0 right-[30%] hidden md:block xl:right-[10%]"
        />
      )}

      <div className="z-10 flex items-center gap-x-4">
        <img
          src={avatar}
          alt={`${name.split(" ")[0]}'s avatar`}
          className="size-7 rounded-full border-2 border-purple-300"
        />
        <div className="flex flex-col gap-y-1">
          <p className="text-preset-2 text-white">{name}</p>
          <p className="text-preset-4 text-purple-50">{role}</p>
        </div>
      </div>
      <p className="text-preset-1 z-10 text-white">{title}</p>
      <p className="text-preset-3 z-10 text-purple-50">“{quote}”</p>
    </article>
  );
}
