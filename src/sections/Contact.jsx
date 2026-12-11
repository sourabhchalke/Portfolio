
import { useState } from "react";
import { personalData } from "../data/personalData";
import { Mail, MessageCircle } from "lucide-react";

const Contact = () => {
  // Store form input values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Store validation errors
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  // Validate form fields
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission through WhatsApp
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Prepare WhatsApp message
    const whatsappMessage =
      `Hello Sourabh!\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Subject: ${formData.subject}\n\n` +
      `Message:\n${formData.message}`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // Create WhatsApp URL
    const whatsappURL =
      `https://wa.me/${personalData.whatsapp}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setErrors({});
  };

  return (
    <section id="contact" className="py-20">

      <div className="max-w-6xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <h2 className="text-3xl font-bold text-white">
            Get In Touch
          </h2>

          <p className="text-gray-400 mt-3">
            Have an opportunity or project in mind?
            Feel free to contact me.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="space-y-6">

            <h3 className="text-2xl font-semibold text-white">
              Let's Connect
            </h3>

            <p className="text-gray-400 leading-relaxed">
              I am actively looking for React.js Frontend Developer
              and MERN Stack Developer opportunities.
              Feel free to reach out to me.
            </p>

            {/* Email */}
            <div className="flex items-center gap-4">

              <Mail className="text-blue-400" size={24} />

              <div>
                <p className="text-gray-400 text-sm">
                  Email
                </p>

                <a
                  href={`mailto:${personalData.email}`}
                  className="text-white hover:text-blue-400"
                >
                  {personalData.email}
                </a>
              </div>

            </div>

            {/* WhatsApp */}
            <div className="flex items-center gap-4">

              <MessageCircle
                className="text-green-400"
                size={24}
              />

              <div>
                <p className="text-gray-400 text-sm">
                  WhatsApp
                </p>

                <a
                  href={`https://wa.me/${personalData.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-green-400"
                >
                  Chat on WhatsApp
                </a>
              </div>

            </div>

          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-gray-800 p-6 rounded-xl space-y-5"
            noValidate
          >

            {/* Name */}
            <div>
              <label className="block text-gray-300 mb-2">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full bg-gray-900 text-white border border-gray-700 rounded-lg p-3 outline-none focus:border-blue-500"
              />

              {errors.name && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-300 mb-2">
                Your Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full bg-gray-900 text-white border border-gray-700 rounded-lg p-3 outline-none focus:border-blue-500"
              />

              {errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Subject */}
            <div>
              <label className="block text-gray-300 mb-2">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                className="w-full bg-gray-900 text-white border border-gray-700 rounded-lg p-3 outline-none focus:border-blue-500"
              />

              {errors.subject && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.subject}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-300 mb-2">
                Your Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Write your message..."
                className="w-full bg-gray-900 text-white border border-gray-700 rounded-lg p-3 outline-none focus:border-blue-500 resize-none"
              />

              {errors.message && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-lg transition-colors"
            >
              Send via WhatsApp
              <MessageCircle size={18} />
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;
