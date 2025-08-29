import React from 'react';

function Contact() {
  const handleContactSubmit = (event) => {
    event.preventDefault(); 
    alert('Thank you for your message!');
    event.target.reset(); 
  };

  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container">
        <h2>Contact Me</h2>
        <form onSubmit={handleContactSubmit}> 
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label> 
            <input type="text" className="form-control" id="name" required />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" id="email" required />
          </div>
          <div className="mb-3">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea className="form-control" id="message" rows="4"></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Submit</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
