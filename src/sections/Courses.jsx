import Yoga1 from "../images/yoga1.jpg";
import Yoga2 from "../images/yoga2.jpg";
import Yoga3 from "../images/yoga3.jpg";
import Yoga4 from "../images/yoga4.jpg";
import Yoga5 from "../images/yoga5.jpg";
import Yoga6 from "../images/yoga6.jpg";
const Courses = () => {
  return (
    <div className="bg-[#F3F8FB]">
      <div className="mx-auto max-w-screen-xl px-5 py-12">
        <h1 className="text-center text-3xl sm:text-5xl lg:text-6xl font-light text-[#2E69EC] my-[4%]">
          Courses and Program
        </h1>
        <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <img className="w-full" src={Yoga1} alt="Yoga 1 image" />
            <h4 className="text-3xl text-[#1E73BE] font-bold my-3">
              Yoga for Beginners
            </h4>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta
              itaque nemo pariatur.
            </p>
          </div>
          <div>
            <img className="w-full" src={Yoga2} alt="Yoga 1 image" />
            <h4 className="text-3xl text-[#1E73BE] font-bold  my-3">
              Ashtanga Yoga
            </h4>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta
              itaque nemo pariatur.
            </p>
          </div>
          <div>
            <img className="w-full" src={Yoga3} alt="Yoga 1 image" />
            <h4 className="text-3xl text-[#1E73BE] font-bold   my-3">
              Yoga for a slim figure
            </h4>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta
              itaque nemo pariatur.
            </p>
          </div>
          <div>
            <img className="w-full" src={Yoga4} alt="Yoga 1 image" />
            <h4 className="text-3xl text-[#2E69EC] font-bold my-3">
              Yoga for Beginners
            </h4>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta
              itaque nemo pariatur.
            </p>
          </div>
          <div>
            <img className="w-full" src={Yoga5} alt="Yoga 1 image" />
            <h4 className="text-3xl text-[#2E69EC] font-bold my-3">
              Yoga for Beginners
            </h4>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta
              itaque nemo pariatur.
            </p>
          </div>
          <div>
            <img className="w-full" src={Yoga6} alt="Yoga 1 image" />
            <h4 className="text-3xl text-[#2E69EC] font-bold my-3">
              Yoga for Beginners
            </h4>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta
              itaque nemo pariatur.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
