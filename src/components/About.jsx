import meeting from "../assets/meeting.jpg";
import office from "../assets/office.jpg";

function About() {
  return (
    <section className="about-section">

      <div className="about-card">
        <div className="text-side">
          <h2>Tomorrow should be better than today</h2>

          <p>
            We are a team of strategists, designers communicators,
            researchers. Together, we believe that progress only
            happens when you refuse to play things safe.
          </p>

          <a href="/">Read More →</a>
        </div>

        <img
          src={meeting}
          alt="meeting"
          className="image-circle"
        />
      </div>

      <div className="about-card">

        <img
          src={office}
          alt="office"
          className="image-circle"
        />

        <div className="text-side">
          <h2>See how we can help you progress</h2>

          <p>
            We add a layer of fearless insights and action that
            allows change makers accelerate their progress.
          </p>

          <a href="/">Read More →</a>
        </div>

      </div>

    </section>
  );
}

export default About;