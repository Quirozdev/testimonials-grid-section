import DanielAvatar from "@/assets/images/image-daniel.jpg";
import PatternQuotationBg from "@/assets/images/bg-pattern-quotation.svg";

function App() {
  return (
    <main>
      <section className="grid grid-cols-1 px-9 py-18">
        <article className="relative flex flex-col gap-y-4 rounded-lg bg-purple-500 p-8 shadow-[40px_60px_50px_-47px_rgba(72,85,106,0.24)]">
          <img
            src={PatternQuotationBg}
            alt=""
            className="absolute top-0 right-[30%] hidden md:block xl:right-[10%]"
          />
          <div className="z-10 flex items-center gap-x-4">
            <img
              src={DanielAvatar}
              alt="Daniel's avatar"
              className="size-7 rounded-full border-2 border-purple-300"
            />
            <div className="flex flex-col gap-y-1">
              <p className="text-preset-2 text-white">Daniel Clifford</p>
              <p className="text-preset-4 text-purple-50">Verified Graduate</p>
            </div>
          </div>
          <p className="text-preset-1 z-10 text-white">
            I received a job offer mid-course, and the subjects I learned were
            current, if not more so, in the company I joined. I honestly feel I
            got every penny’s worth.
          </p>
          <p className="text-preset-3 z-10 text-purple-50">
            “ I was an EMT for many years before I joined the bootcamp. I’ve
            been looking to make a transition and have heard some people who had
            an amazing experience here. I signed up for the free intro course
            and found it incredibly fun! I enrolled shortly thereafter. The next
            12 weeks was the best - and most grueling - time of my life. Since
            completing the course, I’ve successfully switched careers, working
            as a Software Engineer at a VR startup. ”
          </p>
        </article>
      </section>
    </main>
  );
}

export default App;
