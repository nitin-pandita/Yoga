import Background from "../images/description.jpg";
import Button from "../components/Button";
const Description = () => {
  return (
    <div className="relative">
      <div className="flex min-h-[85vh] items-center">
        <img
          className="absolute inset-0 h-full w-full object-cover brightness-75"
          src={Background}
          alt=""
        />
        <div className="content relative w-full px-5 py-12 sm:px-[10%]">
          <h4 className="bg-white rounded-full p-2 max-w-sm text-center">
            <span className="text-pink-600">20% Off</span> for the first 3
            months
          </h4>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl my-8 font-bold text-white">
            Empowerment comes <br /> from within
          </h1>
          <p className="text-lg sm:text-2xl max-w-xl mb-6 text-white">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quae,
            dolores.
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <Button />
            <div className="text-xl sm:text-2xl text-white">
              <a
                href=""
                className="hover:text-pink-500 transition duration-150"
              >
                <i className="fa-regular fa-circle-play fa-2xl "></i> Where to Begin
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Description;
