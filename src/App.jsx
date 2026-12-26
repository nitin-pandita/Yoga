import { Nav, Description, MemberShip, Courses, Contact } from "./sections";
const App = () => {
  return (
    <div className="mx-auto max-w-screen-2xl">
      <div className="nav">
        <Nav />
      </div>
      <div className="description">
        <Description />
      </div>
      <div className="memberShip">
        <MemberShip />
      </div>
      <div className="course">
        <Courses />
      </div>
      <div className="contact">
        <Contact />
      </div>
    </div>
  );
};

export default App;
