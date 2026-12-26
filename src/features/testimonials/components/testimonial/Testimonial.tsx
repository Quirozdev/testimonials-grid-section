import PatternQuotationBg from "@/assets/images/bg-pattern-quotation.svg";
import {
  avatarStyles,
  containerStyles,
  nameStyles,
  quoteStyles,
  roleStyles,
  titleStyles,
} from "@/features/testimonials/components/testimonial/testimonial.styles";
import type { Testimonial } from "@/features/testimonials/model/testimonials.types";

type Props = Testimonial;

export default function Testimonial({
  name,
  role,
  avatar,
  title,
  quote,
  variant,
}: Props) {
  return (
    <article className={containerStyles({ variant })}>
      {variant === "primary" && (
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
          className={avatarStyles({ variant })}
        />
        <div className="flex flex-col gap-y-1">
          <p className={nameStyles({ variant })}>{name}</p>
          <p className={roleStyles({ variant })}>{role}</p>
        </div>
      </div>
      <p className={titleStyles({ variant })}>{title}</p>
      <p className={quoteStyles({ variant })}>“ {quote} ”</p>
    </article>
  );
}
