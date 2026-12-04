export default function Contact() {
  return (
    <div className="page-content">
      <h2>Contact Us</h2>
      {/* Using htmlFor with matching id makes this form accessible */}
      <form className="contact-form">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" required />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" required />

        <label htmlFor="message">Message</label>
        <textarea id="message" rows="4" required></textarea>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}