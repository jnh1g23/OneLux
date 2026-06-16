"use client";
import { useState } from "react";
import SectionTitle from "./SectionTitle";
import './contactForm.css'

export default function ContactForm() {
  const initialState = {
    name: "",
    email: "",
    phone: "",
    message: "",
    validate: "",
  };
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState(initialState);

  const handleTextChange = (e: Event | any) => {
    const { name, value } = e.target;
    setText({ ...text, [name]: value, validate: "" });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setResult("");

    const form = new FormData(e.currentTarget);
    form.append("access_key", "9b384035-7e3c-4e8a-9a4e-a11e5cecf107");

    try {
      const resp = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });
      let data: any;
      try {
        data = await resp.json();
      } catch (e) {
        setResult(`Error: invalid JSON response (${resp.status})`);
        return;
      }

      if (resp.ok) {
        setResult(data.success ? "Success! Thank you." : `Error: ${data.error || 'Submission failed'}`);
      } else {
        setResult(`Error: ${data.error || 'Submission failed'} (status ${resp.status})`);
      }
    } catch (err) {
      setResult(`Network error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="make-an-enquiry" className="make-an-enquiry">
      <div className="container" data-aos="fade-up">
        <SectionTitle title="Enquiries" subtitle="Make an Enquiry" />
        <form
          onSubmit={onSubmit}
          className="enquiry-form"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="row">
            <div className="col-lg-4 col-md-6 form-group">
              <input
                type="text"
                name="name"
                value={text.name}
                className="form-control"
                placeholder="Name"
                onChange={handleTextChange}
                required
              />
            </div>
            <div className="col-lg-4 col-md-6 form-group mt-3 mt-md-0">
              <input
                type="email"
                name="email"
                className="form-control"
                value={text.email}
                placeholder="Email Address:"
                onChange={handleTextChange}
                required
              />
            </div>
            <div className="col-lg-4 col-md-6 form-group mt-3 mt-md-0">
              <input
                type="phone"
                name="phone"
                className="form-control"
                value={text.phone}
                placeholder="Phone Number:"
                onChange={handleTextChange}
              />
            </div>
            <div className="form-group mt-3">
              <textarea
                className="form-control"
                name="message"
                value={text.message}
                rows={5}
                placeholder="Message:"
                onChange={handleTextChange}
                required
              ></textarea>
            </div>
          </div>
          <button type="submit" disabled={loading}>
            {loading ? "Sending…" : "Submit"}
          </button>
          <p>{result}</p>
        </form>
      </div>
    </section>
  );
}
