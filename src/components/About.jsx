import React from 'react';

const profileImageUrl = '/assets/profile.jpg'; 

function About() {
  return (
    <section
      id="about"
      className="text-center"
      style={{
        backgroundColor: 'lightblue',
        minHeight: '100vh',
        paddingTop: '60px',   
        paddingBottom: '80px' 
      }}
    >
      <div className="container">
        <h2>About Me</h2>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <img
              src={profileImageUrl}
              alt="Profile"
              className="img-fluid rounded-circle mb-4 mx-auto d-block"
              style={{
                maxWidth: '250px',
                border: '5px solid white',
                boxShadow: '0 0 10px rgba(0,0,0,0.1)',
              }}
            />
            <p className="list-unstyled fs-5">
              Hello! I am Shaq Maverik V. Katigbak, an Entertainment and Multimedia Computing student 
              at De La Salle Lipa. I specialize in game development have experience with Unity and Construct 2.
              I also have some experience in 2D animation principles. Here is my portfolio showcasing my projects and skills.
            </p>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-md-6 text-center">
            <h3>Skills</h3>
            <ul className="list-unstyled fs-5">
              <li>Unity (Game Development)</li>
              <li>Construct 2</li>
              <li>2D Animation Principles</li>
            </ul>
          </div>
          <div className="col-md-6 text-center">
            <h3>Interests</h3>
            <ul className="list-unstyled fs-5">
              <li>Game Development</li>
              <li>Gaming</li>
              <li>Watching Animated Media</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;




