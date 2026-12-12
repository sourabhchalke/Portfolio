
import { useState } from "react";
import { personalData } from "../data/personalData";
import {
  Mail,
  MessageCircle,
  Send,
  ArrowUpRight,
  User,
  AtSign,
  FileText,
  MessageSquare,
} from "lucide-react";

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

    if (!validateForm()) return;

    const whatsappMessage =
      `Hello Sourabh!\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Subject: ${formData.subject}\n\n` +
      `Message:\n${formData.message}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);

    const whatsappURL =
      `https://wa.me/${personalData.whatsapp}?text=${encodedMessage}`;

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

  // Reusable input styling
  const inputClasses =
    "w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 py-20 sm:py-24"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

{/* Contact width section */}
      <div className="relative z-10 w-full md:w-[90%] lg:w-[80%] mx-auto">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-400">
            Contact Me
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let's Work{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Together
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Have a job opportunity, project idea, or just want to connect?
            I'd love to hear from you.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">

          {/* Left: Contact Information */}
          <div className="flex flex-col justify-center space-y-8">

            <div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Let's Connect
              </h3>

              <p className="mt-4 max-w-md leading-7 text-slate-400">
                I am actively looking for React.js Frontend Developer
                and MERN Stack Developer opportunities. If you have
                an opportunity or would like to discuss a project,
                feel free to reach out.
              </p>
            </div>

            {/* Availability Card */}
            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />
                </span>

                <span className="text-sm font-semibold text-green-400">
                  Open to Opportunities
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Available for entry-level Frontend Developer and
                MERN Stack Developer opportunities.
              </p>
            </div>

            {/* Email Contact */}
            <a
              href={`mailto:${personalData.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-slate-900"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                <Mail size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-400">Email Me</p>
                <p className="mt-1 break-all font-medium text-white">
                  {personalData.email}
                </p>
              </div>

              <ArrowUpRight
                size={20}
                className="shrink-0 text-slate-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
              />
            </a>

            {/* WhatsApp Contact */}
            <a
              href={`https://wa.me/${personalData.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-green-500/40 hover:bg-slate-900"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-green-400 transition-colors group-hover:bg-green-500 group-hover:text-white">
                <MessageCircle size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-400">WhatsApp</p>
                <p className="mt-1 font-medium text-white">
                  Chat with me
                </p>
              </div>

              <ArrowUpRight
                size={20}
                className="shrink-0 text-slate-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-green-400"
              />
            </a>

          </div>

          {/* Right: Contact Form */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">

            <div className="mb-7">
              <h3 className="text-xl font-bold text-white">
                Send Me a Message
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Fill out the form and I'll get back to you.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              noValidate
            >

              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`${inputClasses} pl-11`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                </div>

                {errors.name && (
                  <p id="name-error" className="mt-2 text-sm text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Email
                </label>

                <div className="relative">
                  <AtSign
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`${inputClasses} pl-11`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                </div>

                {errors.email && (
                  <p id="email-error" className="mt-2 text-sm text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Subject
                </label>

                <div className="relative">
                  <FileText
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter subject"
                    className={`${inputClasses} pl-11`}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "subject-error" : undefined
                    }
                  />
                </div>

                {errors.subject && (
                  <p id="subject-error" className="mt-2 text-sm text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Message
                </label>

                <div className="relative">
                  <MessageSquare
                    size={18}
                    className="absolute left-4 top-4 text-slate-500"
                  />

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Write your message..."
                    className={`${inputClasses} resize-none pl-11`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                  />
                </div>

                {errors.message && (
                  <p id="message-error" className="mt-2 text-sm text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-green-900/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-green-500/20 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                Send via WhatsApp

                <Send
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-xs text-slate-500">
                Your message will open directly in WhatsApp.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
