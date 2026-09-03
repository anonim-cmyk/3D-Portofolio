import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const ShowCaseSection = () => {
  const sectionRef = useRef(null);
  const project1Ref = useRef(null);
  const project2Ref = useRef(null);
  const project3Ref = useRef(null);

  useGSAP(() => {
    const projects = [
      project1Ref.current,
      project2Ref.current,
      project3Ref.current,
    ];
    projects.forEach((project, index) => {
      gsap.fromTo(
        project,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: project,
            start: "top bottom-=100",
          },
        }
      );
    });
    gsap.fromTo(
      sectionRef.current,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 1.5,
      }
    );
  }, []);
  return (
    <section id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div className="first-project-wrapper" ref={project1Ref}>
            <div className="image-wrapper">
              <a
                href="https://gsap-landing-cocktail.vercel.app/"
                className="cursor-pointer"
                target="blank"
              >
                <img src="/images/gsap-landing.png" alt="project-satu" />
              </a>
            </div>
            <div className="text-content">
              <h2>
                Experience Mocktail Perfection with Our User-Friendly App.
              </h2>
              <p className="text-white-50 md:text-xl">
                Powered by modern technology and GSAP animations, designed to
                deliver a fresh, interactive, and user-friendly mocktail
                experience.
              </p>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={project2Ref}>
              <div className="image-wrapper bg-[#ffefdb]">
                <a
                  href="https://xora-landing-one.vercel.app/"
                  target="blank"
                  className="cursor-pointer"
                >
                  <img src="/images/xora-landing.png" alt="project-dua" />
                </a>
              </div>
              <h2>XORA – Smart, Intuitive, and Powerful</h2>
            </div>

            <div className="project" ref={project3Ref}>
              <div className="image-wrapper bg-[#ffefdb]">
                <a href="https://sentri-post.vercel.app">
                  <img src="/images/project3.png" alt="project-tiga" />
                </a>
              </div>
              <h2>SENTRIPOSTS - Automation Posting With Background Job</h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowCaseSection;
