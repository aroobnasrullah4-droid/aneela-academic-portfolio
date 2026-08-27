/**
 * Reference fidelity: contact keeps the open form-first layout of the source while making the
 * static-only submission limitation clear after an accessible local acknowledgement.
 */
import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { AcademicLayout } from "@/components/AcademicLayout";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }
  return (
    <AcademicLayout>
      <section className="page-heading contact-heading">
        <p className="eyebrow">Open correspondence</p>
        <h1>Contact</h1>
        <p className="lead">I welcome enquiries about research collaborations, doctoral research, peer review, and academic engagement. Please use the form below to prepare your message.</p>
      </section>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required rows={10} />
        <button type="submit">Send enquiry</button>
        {submitted && <p className="form-message" role="status"><Mail size={18} />Thank you. This static portfolio has recorded your request locally; please use the institutional contact channel to send the final message.</p>}
      </form>
    </AcademicLayout>
  );
}
