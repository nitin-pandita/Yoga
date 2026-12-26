
const MemberShip = () => {
  return (
    <div className="bg-[#F3F8FB] grid gap-10 px-5 py-16 sm:px-[8%] lg:grid-cols-3 lg:items-center">
      <div>
        <h1 className="text-blue-600 text-3xl sm:text-5xl lg:text-4xl xl:text-5xl font-bold">
          Membership <br /> benefits
        </h1>
        <p className="w-[80%] my-10">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates
          voluptate neque impedit.
        </p>
        <button className="p-3 border-2 border-blue-500 text-blue-600 hover:bg-blue-500 transition hover:text-white duration-500 rounded-sm">
          Read More <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
      <div className="grid gap-7 sm:grid-cols-2 lg:col-span-2">
        <div className="two-card grid gap-7">
          <div className="item1 bg-white shadow-xl py-12 flex justify-center flex-col px-5 items-center text-center hover:cursor-pointer hover:bg-[#E1A0CC] hover:text-white transition duration-300">
            <i className="fa-solid fa-square-caret-up fa-2xl text-[#1E73BE]"></i>
            <p className="text-2xl text-blue-400 my-5">
              World Class <br />
              Teachers
            </p>
            <p className="text-sm mb-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
              dicta?
            </p>
            <i className="fa-solid fa-arrow-right fa-2xl text-[#1E73BE]"></i>
          </div>
          <div className="item2  bg-white shadow-xl py-12 flex justify-center flex-col px-5 items-center text-center">
            <i className="fa-solid fa-cloud fa-2xl text-[#1E73BE]"></i>
            <h3 className="text-2xl text-blue-400 my-5">Execution control</h3>
            <p className="mb-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
              dicta?
            </p>
            <i className="fa-solid fa-arrow-right fa-2xl text-[#1E73BE]"></i>
          </div>
        </div>
        <div className="self-center">
          <div className="item2  bg-white shadow-xl py-12 flex justify-center flex-col px-5 items-center text-center">
            <i className="fa-solid fa-cloud fa-2xl text-[#1E73BE]"></i>
            <h3 className="text-2xl text-blue-400 my-5">Execution control</h3>
            <p className="mb-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
              dicta?
            </p>
            <i className="fa-solid fa-arrow-right fa-2xl text-[#1E73BE]"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberShip;
