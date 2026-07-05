import "../styles/about.css";

function About() {
  return (
    <div className="about-container">

      <div className="about-card">

        <h2>About Smart Parking System</h2>

        <p>
          The Smart Vehicle Parking System is a web-based application designed
          to simplify parking management to urban areas. It allows users to
          easily find available parking slots, book and
          manage their parking activities efficiently.
        </p>

        <p>
          This system helps reduce traffic congestion and time wasted in
          searching for parking. It also ensures proper utilization of parking
          spaces by preventing double booking and maintaining accurate records.
        </p>

        <p>
          The project is developed using modern technologies like React for
          frontend and Django for backend, providing a smooth and reliable user
          experience.
        </p>

        <h3>Key Features</h3>

        <ul>
          <li>✔ User Registration & Login</li>
          <li>✔ Real-time Slot Booking</li>
          <li>✔ Parking History Tracking</li>
          <li>✔ Secure and Easy Management</li>
        </ul>

      </div>

    </div>
  );
}

export default About;
