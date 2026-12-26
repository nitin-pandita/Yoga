import Background from "../images/yoga6.jpg";
const Contact = () => {
  return (
    <div className="bg-[#F3F8FB] px-4 py-12 sm:px-[10%]">
      <div className="mx-auto max-w-screen-xl">
        <img className="w-full" src={Background} alt="" />
        <div className="relative mx-auto bg-white p-5 sm:-mt-20 sm:w-[90%] sm:p-10">
          <form className="grid items-center gap-8 lg:grid-cols-2">
            <div className="info flex min-w-0 flex-col ">
              <input
                type="text"
                className="p-4 outline-none text-xl text-left w-[100%]"
                placeholder="Enter your Name"
              />
              <span className="h-[0.5px] bg-blue-500 w-[100%]"></span>
              <input
                type="number"
                className="my-2 p-1 text-xl outline-none w-[100%]"
                placeholder="Enter you Contact"
              />
              <span className="h-[1px] bg-blue-500 w-[100%] mb-5"></span>
              <button className="px-2 py-4 bg-blue-600 text-xl text-white">
                SEND
              </button>
            </div>
            <div className="info flex min-w-0 flex-col items-start">
              <h1 className="text-3xl xl:text-5xl text-blue-500 mb-5">
                Are you Interested ?
              </h1>
              <h1 className="text-3xl xl:text-5xl text-blue-500 mb-5">Contact Us</h1>
              <h5 className="text-xl mb-5">Email us at or call this number</h5>
              <p className="text-xl sm:text-2xl text-blue-500">+(123)456-78-90</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
