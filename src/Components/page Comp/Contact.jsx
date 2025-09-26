import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { SBtn } from "../Reusable comp/SBtn";
import "../../Style/contact.scss";
import { viewVariantXM, viewVariantXP } from "../Reusable comp/Variant";
import { Headline } from "../Reusable comp/Headline";
import { useForm, ValidationError } from "@formspree/react";

export const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [showAlert, setShowAlert] = useState(false);
  const [color, setColor] = useState(false);
  const [state, handleSubmit] = useForm("xyzdlykv");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (state.succeeded) {
      setFormData({ name: "", email: "", message: "" });
      setColor(true);
      setShowAlert(true);

      setTimeout(() => {
        setColor(false);
        setShowAlert(false);
      }, 3000);
    }
  }, [state.succeeded]);

  const customSubmit = (e) => {
    e.preventDefault();
    handleSubmit(e);
  };

  return (
    <>
      <section className="d-flex align-items-center position-relative overflow-hidden">
        <div className="contact-section"></div>
        <div className="container mb-3 position-relative">
          <div className="text-center mb-5">
            <Headline
              headingTwo="Get In Touch"
              para="Ready to work together? Let's create something amazing"
            />
          </div>

          <div className="row g-4">
            {/* Contact Info */}
            <motion.div
              variants={viewVariantXM}
              initial="hidden"
              whileInView="show"
              exit="exit"
              viewport={{ amount: 0.5 }}
              className="col-lg-6"
            >
              <div className="p-4 rounded-4 mb-4 card skillCardBg bgMainBlue">
                <h3 className="h4 text-white mb-4">Contact Info</h3>

                <div className="mb-3">
                  <a
                    href="mailto:priyanshu3316@gmail.com"
                    className="text-decoration-none text-white d-flex align-items-center"
                  >
                    <span className="me-3">📧</span>
                    <p className="m-0"><b>Email :</b> priyanshu3316@gmail.com</p>
                  </a>
                </div>

                <div className="mb-3">
                  <a
                    href="tel:+918802126780"
                    className="text-decoration-none text-white d-flex align-items-center"
                  >
                    <span className="me-3">📞</span>
                    <p className="m-0"><b>Phone :</b> +91 8802126780</p>
                  </a>
                </div>

                <div className="mb-4 d-flex align-items-center text-white">
                  <span className="me-3">📍</span>
                  <p className="m-0"><b>Location :</b> North West Delhi, India</p>
                </div>

                <div>
                  <h5 className="text-white mb-3">Follow Me</h5>
                  <div className="d-flex gap-3 social-icons">
                    <a href="https://github.com/Priyanshu3316" className="text-white text-decoration-none"><FaGithub /></a>
                    <a href="https://www.linkedin.com/in/priyanshu3316/" className="text-white text-decoration-none"><FaLinkedinIn /></a>
                    <a href="https://leetcode.com/u/priyanshu3316/" className="text-white text-decoration-none"><SiLeetcode /></a>
                    <a href="https://www.instagram.com/priyanshu1898" className="text-white text-decoration-none"><FaInstagram /></a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={viewVariantXP}
              initial="hidden"
              whileInView="show"
              exit="exit"
              viewport={{ amount: 0.5 }}
              className="col-lg-6"
            >
              {showAlert && (
                <div className="alert alert-success alert-dismissible fade show mb-4">
                  Message sent successfully! Thank you for reaching out.
                  <button type="button" className="btn-close" onClick={() => setShowAlert(false)}></button>
                </div>
              )}

              <form onSubmit={customSubmit} noValidate className="p-4 rounded-4 card skillCardBg bgMainBlue">
                <h3 className="h4 text-white mb-4 text-center">Send Message</h3>

                <div className="mb-3">
                  <label htmlFor="name" className="form-label text-white">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-control"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label text-white">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label text-white">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className="form-control"
                    placeholder="Your message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} />
                </div>

                <SBtn
                  text={state.submitting ? "Sending..." : "Send Message"}
                  className="align-self-end w-100 text-center"
                  type="submit"
                  red={color}
                  disabled={state.submitting}
                />
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="text-center text-light small copyright-div rounded-top-4 py-4">
        <div className="copyright-text">❤️ by Priyanshu. © {new Date().getFullYear()}</div>
      </div>
    </>
  );
};
