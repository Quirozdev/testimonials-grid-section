import type { Testimonial } from "@/features/testimonials/model/testimonials.types";
import DanielAvatar from "@/assets/images/image-daniel.jpg";
import JonathanAvatar from "@/assets/images/image-jonathan.jpg";
import JeanetteAvatar from "@/assets/images/image-jeanette.jpg";

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Daniel Clifford",
    role: "Verified Graduate",
    avatar: DanielAvatar,
    title:
      "I received a job offer mid-course, and the subjects I learned were current, if not more so, in the company I joined. I honestly feel I got every penny’s worth.",
    quote:
      "I was an EMT for many years before I joined the bootcamp. I’ve been looking to make a transition and have heard some people who had an amazing experience here. I signed up for the free intro course and found it incredibly fun! I enrolled shortly thereafter. The next 12 weeks was the  best - and most grueling - time of my life. Since completing the course, I’ve  successfully switched careers, working as a Software Engineer at a VR startup.",
    variant: "primary",
  },
  {
    name: "Jonathan Walters",
    role: "Verified Graduate",
    avatar: JonathanAvatar,
    title: "The team was very supportive and kept me motivated",
    quote:
      "I started as a total newbie with virtually no coding skills. I now work as a mobile engineer for a big company. This was one of the best investments I’ve made in myself.",
    variant: "secondary",
  },
  {
    name: "Jeanette Harmon",
    role: "Verified Graduate",
    avatar: JeanetteAvatar,
    title: "An overall wonderful and rewarding experience",
    quote:
      "Thank you for the wonderful experience! I now have a job I really enjoy, and make a good living while doing something I love.",
    variant: "tertiary",
  },
];
