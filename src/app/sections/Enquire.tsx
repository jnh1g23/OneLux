"use client";

import React, { useState } from "react";
import "./enquire.css";
import ContactForm from "../components/ContactForm";

export default function Enquire() {
  return (
    <section id="enquire" className="enquire">
      <div>
         <ContactForm/>
      </div>
    </section>
   
  );
}
