import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({
    fname: '', lname: '', email: '', phone: '', subject: '', message: ''
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Message sent! We'll be in touch within 24 hours.");
    setForm({ fname: '', lname: '', email: '', phone: '', subject: '', message: '' });
  }

  return (
    <>
      {/* PAGE BANNER */}
      <section className="hero">
        <h4>Get In Touch</h4>
        <h1>Contact <span className="accent">FitPro</span></h1>
        <p>Have a question or want to book a session? We'd love to hear from you.</p>
      </section>

      <main className="page">
        <div>
          {/* CONTACT FORM */}
          <div className="form-container">
            <h2>Send Us a Message</h2>
            <p>We'll get back to you within 24 hours.</p>
            <form onSubmit={handleSubmit}>
              <div>
                <div>
                  <label htmlFor="cfname">First Name</label>
                  <input type="text" id="cfname" name="fname" placeholder="John" value={form.fname} onChange={handleChange} required />
                </div>
                <div>
                  <label htmlFor="clname">Last Name</label>
                  <input type="text" id="clname" name="lname" placeholder="Doe" value={form.lname} onChange={handleChange} required />
                </div>
              </div>
              <div>
                <label htmlFor="cemail">Email Address</label>
                <input type="email" id="cemail" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
              </div>
              <div>
                <label htmlFor="cphone">Phone (optional)</label>
                <input type="tel" id="cphone" name="phone" placeholder="+1 (555) 000-0000" value={form.phone} onChange={handleChange} />
              </div>
              <div>
                <label htmlFor="csubject">Subject</label>
                <div className="select-container">
                  <select id="csubject" name="subject" value={form.subject} onChange={handleChange}>
                    <option value="">Select a topic...</option>
                    <option>General Enquiry</option>
                    <option>Book a Consultation</option>
                    <option>Membership Information</option>
                    <option>Personal Training</option>
                    <option>Trainer Application</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="cmessage">Message</label>
                <textarea id="cmessage" name="message" placeholder="Tell us how we can help..." value={form.message} onChange={handleChange} required />
              </div>
              <button type="submit">Send Message</button>
            </form>
          </div>

          {/* CONTACT INFO */}
          <div>
            <div>
              <h3>📍 Our Location</h3>
              <p>123 Fitness Avenue<br />Sports City, SC 45678<br />United States</p>
            </div>
            <div>
              <h3>📞 Phone</h3>
              <p>+1 (555) 987-6543<br /><span>Mon–Sat, 6am – 9pm</span></p>
            </div>
            <div>
              <h3>✉️ Email</h3>
              <p>hello@fitpro.com<br /><span>We reply within 24 hours</span></p>
            </div>
            <div>
              <h3>🕐 Opening Hours</h3>
              <p>Mon – Fri: 5:30am – 10pm<br />Saturday: 6am – 8pm<br />Sunday: 8am – 4pm</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
