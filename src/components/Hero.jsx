import avatar1 from "../assets/avatar1.jpg";
import avatar2 from "../assets/avatar2.jpg";
import avatar3 from "../assets/avatar3.jpg";
import avatar4 from "../assets/avatar4.jpg";
import avatar5 from "../assets/avatar5.jpg";

function Hero() {
  return (
    <section className="hero">
      <h1>
        The thinkers and
        <br />
        doers were changing
        <br />
        the <span className="green">status</span> Quo with
      </h1>

      <p>
        We are a team of strategists, designers, communicators and
        researchers. Together, we believe that progress only happens
        when you refuse to play things safe.
      </p>

      <div className="circles">
        <img src={avatar1} alt="" className="circle" />
        <img src={avatar2} alt="" className="circle" />
        <img src={avatar3} alt="" className="circle" />
        <img src={avatar4} alt="" className="circle" />
        <img src={avatar5} alt="" className="circle" />
      </div>
    </section>
  );
}

export default Hero;