import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';

const project1Img = '/assets/project1.jpg';
const project2Img = '/assets/project2.jpg';
const project3Img = '/assets/project3.jpg';

function Projects() {
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', body: '' });

  const [backgroundColor, setBackgroundColor] = useState('green');

  const projectsData = [
    {
      id: 1,
      image: project1Img,
      title: 'Cardreamer Animatic',
      shortDescription: 'A short animatic about a game proposal.',
      longDescription:
        'I made this animatic as the Major assessment 3 of our course Principles of 2D Animation. This animatic serves as a trailer for a game proposal I made up for the course. The game is a roguelike deckbuilder inspired by the game Slay the Spire. This animatic shows the main character of the game and his adventures through dreams.',
    },
    {
      id: 2,
      image: project2Img,
      title: 'Fish Clicker Game',
      shortDescription: 'A simple clicker game made with Unity.',
      longDescription:
        'Fish Clicker is game I made with Unity as a graded task for our course Game Programming 2. In Fish Clicker, players can purchase four types of fish at varying prices and interact with them by feeding and selling. Feeding drops food that attracts fish, prompting them to seek out other fed fish to breed and spawn new fish of the same type. Players can sell fish by clicking on them for 40% of their purchase price. The game also features upgrades like an AutoFeeder, which automatically spawns food every second, and an AutoSeller, which sells random fish at the same interval, adding automation to the gameplay.',
    },
    {
      id: 3,
      image: project3Img,
      title: 'Ghostly Conundrums Game',
      shortDescription: 'A short platformer game made with Construct 2',
      longDescription:
        'Ghostly Conundrums is a game I made with Construct 2 as a graded task in our course Introduction to Game Design and Development. This game was made with the theme "Split in Two" in mind. In the game you play as character who is able to split into a ghost form and control various objects. This short game includes a Menu, three levels, and a win screen.',
    },
  ];

  const handleShowModal = (project) => {
    setModalContent({ title: project.title, body: project.longDescription });
    setShowModal(true);
  };

  const handleCloseModal = () => setShowModal(false);

  const handleTitleClick = () => {
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
    setBackgroundColor(randomColor);
  };

  return (
    <section
      id="projects"
      className="d-flex align-items-start text-center"
      style={{
        backgroundColor: backgroundColor,
        minHeight: '100vh',
        paddingTop: '80px',
      }}
    >
      <div className="container">
        <h2>My Projects</h2>
        <div className="row justify-content-center">
          {projectsData.map((project) => (
            <div className="col-md-4 mb-3" key={project.id}>
              <div className="card h-100">
                <img
                  src={project.image}
                  className="card-img-top"
                  alt={`Image for ${project.title}`}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title" onClick={handleTitleClick}>
                    {project.title}
                  </h5>
                  <p className="card-text flex-grow-1">{project.shortDescription}</p>
                  <Button variant="primary" onClick={() => handleShowModal(project)}>
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{modalContent.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>{modalContent.body}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </section>
  );
}

export default Projects;


