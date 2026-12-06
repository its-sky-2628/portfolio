import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-index">06 / GET IN TOUCH</div>
      <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
      <h2>Let's make<br /><span>something matter.</span></h2>
      <a className="contact-email" href="mailto:shreyanshyadav9672@gmail.com">
        shreyanshyadav9672@gmail.com ↗
      </a>
      <div className="contact-bottom">
        <div className="contact-details">
          <p><FaPhoneAlt /> +91 9672925810</p>
          <p><FaMapMarkerAlt /> Greater Noida, Uttar Pradesh, India</p>
        </div>
        <div className="contact-socials">
          <a href="https://github.com/its-sky-2628" target="_blank" rel="noreferrer"><FaGithub /> GitHub ↗</a>
          <a href="https://www.linkedin.com/in/shreyansh-yadav-2b7856351/" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn ↗</a>
          <a href="mailto:shreyanshyadav9672@gmail.com"><FaEnvelope /> Email ↗</a>
        </div>
      </div>
    </section>
  );
}
