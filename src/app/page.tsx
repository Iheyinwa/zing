import PreloaderWrapper from "@/components/layouts/PageWithPre-loader";
import FancyButton from "@/components/ui/Button";
import { FunDecor } from "@/components/ui/FunDecor";
import PageWrapper from "./PageWrapper";

export default function Home() {
  return (
    <PageWrapper>
      <PreloaderWrapper>
        <section className="flex flex-col justify-center items-center px-4 md:px-10 mx-auto text-center">
          <FunDecor />
          <section className="flex w-[90%] md:w-[90%] flex-col items-center justify-center gap-[10px] pt-28 md:pt-12 pb-12">
            <div>
              <h1 className="text-5xl md:text-8xl  font-bold mb-4">
                The best place to{" "}
                <span className="text-indigo font-sans">learn</span> and{" "}
                <span className="text-mustard font-sans">play </span>
              </h1>
              <h1 className="text-5xl md:text-8xl  font-bold mb-4">for kids</h1>
            </div>

            <p className="text-lg text-gray-600 mb-6 text-center sm:w-[70%] lg:w-[50%]">
              Discover a world of interactive learning modules designed for
              curious kids. Dive into a variety of topics, from science to art,
              and ignite your passion for knowledge!.
            </p>
            <FancyButton
              text={"Start Learning"}
              classes="bg-indigo text-white py-[6px] shadow-md border-indigo drop-shadow-lg"
              arrowClass="text-indigo bg-white w-12 h-12"
            />
          </section>
        </section>
      </PreloaderWrapper>
    </PageWrapper>
  );
}
