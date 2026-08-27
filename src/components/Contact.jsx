import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Contact Component
 * Displays contact form for user inquiries
 */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const validate = useCallback((data) => {
    const newErrors = {};
    if (!data.name.trim()) newErrors.name = "Please enter your name.";
    if (!data.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(data.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
    }
    if (!data.message.trim()) newErrors.message = "Please enter a message.";
    return newErrors;
  }, []);

  const handleBlur = useCallback(
    (e) => {
      const { name } = e.target;
      const newErrors = validate(formData);
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    },
    [formData, validate],
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const newErrors = validate(formData);
      setErrors(newErrors);
      if (Object.keys(newErrors).length > 0) {
        const firstErrorField = document.querySelector(
          Object.keys(newErrors)
            .map((f) => `#${f}`)
            .join(", "),
        );
        if (firstErrorField) firstErrorField.focus();
        return;
      }
      setIsLoading(true);
      setSubmitError("");
      try {
        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            "form-name": "contact",
            "bot-field": "",
            ...formData,
          }).toString(),
        });

        if (!response.ok) throw new Error("Form submission failed");
        setIsLoading(false);
        setShowSuccess(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setShowSuccess(false), 5000);
      } catch {
        setIsLoading(false);
        setSubmitError(
          "Your message could not be sent. Please try again or contact me directly.",
        );
      }
    },
    [formData, validate],
  );

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
      style={{ position: "relative", zIndex: 1, marginTop: "2rem" }}
    >
      {/* Floating badge */}
      <div
        style={{
          position: "absolute",
          top: "-1.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
        }}
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: 0.2,
            duration: 0.6,
            type: "spring",
            stiffness: 200,
          }}
          style={{
            background: "linear-gradient(120deg, #0066cc 0%, #00a78e 100%)",
            color: "#fff",
            borderRadius: "2rem",
            padding: "0.5rem 1.5rem",
            fontWeight: 700,
            fontSize: "1.1rem",
            boxShadow: "0 2px 12px 0 rgba(31,58,138,0.2)",
            letterSpacing: "0.04em",
            display: "flex",
            alignItems: "center",
            gap: "0.7rem",
          }}
        >
          <i
            className="fas fa-envelope"
            style={{ marginRight: "0.5rem" }}
            aria-hidden="true"
          ></i>
          Contact
        </motion.div>
      </div>
      <div
        className="container"
        style={{
          backdropFilter: "blur(10px) saturate(160%)",
          background: "rgba(247, 248, 251, 0.95)",
          borderRadius: "1.5rem",
          boxShadow: "0 8px 32px 0 rgba(31, 58, 138, 0.12)",
          padding: "2.5rem 1.5rem",
          position: "relative",
        }}
      >
        {/* Animated accent divider */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "100%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            height: "5px",
            background: "linear-gradient(90deg, #0066cc 0%, #00a78e 100%)",
            borderRadius: "1.5rem",
            marginBottom: "1.5rem",
          }}
        />
        <motion.h2
          id="contact-heading"
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          style={{ color: "#0066cc" }}
        >
          <i
            className="fas fa-envelope"
            style={{ marginRight: "0.5rem" }}
            aria-hidden="true"
          ></i>
          Contact
        </motion.h2>

        <AnimatePresence mode="wait">
          {showSuccess && (
            <motion.div
              className="form-response success"
              role="alert"
              aria-live="polite"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              Thank you! Your message has been sent successfully. I'll get back
              to you soon.
            </motion.div>
          )}
        </AnimatePresence>

        <motion.form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          className="contact-form"
          onSubmit={handleSubmit}
          aria-label="Contact form"
          noValidate
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Do not fill this out: <input name="bot-field" />
            </label>
          </p>

          <motion.div
            className="form-group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <motion.input
              type="text"
              id="name"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              whileFocus={{
                scale: 1.02,
                boxShadow: "0 0 10px rgba(0,0,0,0.08)",
              }}
              transition={{ duration: 0.2 }}
            />
            <AnimatePresence>
              {errors.name && (
                <motion.p
                  id="name-error"
                  className="form-error"
                  role="alert"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {errors.name}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            className="form-group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <motion.input
              type="email"
              id="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              whileFocus={{
                scale: 1.02,
                boxShadow: "0 0 10px rgba(0,0,0,0.08)",
              }}
              transition={{ duration: 0.2 }}
            />
            <AnimatePresence>
              {errors.email && (
                <motion.p
                  id="email-error"
                  className="form-error"
                  role="alert"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {errors.email}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            className="form-group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <label htmlFor="message" className="form-label">
              Message
            </label>
            <motion.textarea
              id="message"
              name="message"
              className="form-control"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              whileFocus={{
                scale: 1.02,
                boxShadow: "0 0 10px rgba(0,0,0,0.08)",
              }}
              transition={{ duration: 0.2 }}
            ></motion.textarea>
            <AnimatePresence>
              {errors.message && (
                <motion.p
                  id="message-error"
                  className="form-error"
                  role="alert"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {errors.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.button
            type="submit"
            className={`btn btn-primary btn-block ${isLoading ? "btn-loading" : ""}`}
            disabled={isLoading}
            whileHover={!isLoading ? { scale: 1.05 } : {}}
            whileTap={!isLoading ? { scale: 0.95 } : {}}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            aria-label="Send message to Habeeb Kehinde"
            aria-busy={isLoading}
          >
            {!isLoading && (
              <>
                <i
                  className="fas fa-paper-plane"
                  style={{ marginRight: "0.5rem" }}
                  aria-hidden="true"
                ></i>
                Send Message
              </>
            )}
            {isLoading && <span aria-label="Sending message">Sending...</span>}
          </motion.button>

          <AnimatePresence>
            {submitError && (
              <motion.div
                className="form-response error"
                role="alert"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {submitError}
              </motion.div>
            )}
            {showSuccess && (
              <motion.div
                className="form-success"
                role="status"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <i
                  className="fas fa-check-circle"
                  aria-hidden="true"
                  style={{ marginRight: "0.5rem" }}
                ></i>
                Thank you! Your message has been sent successfully.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
};

Contact.propTypes = {
  // Contact is a standalone component with no required props
};

export default React.memo(Contact);
