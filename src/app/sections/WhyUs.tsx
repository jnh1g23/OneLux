import React from "react";
import "./whyUs.css";
import WhyUsCard from "../components/WhyUsCard";
import { whyUs } from "../data/data";
import SectionTitle from "../components/SectionTitle";

export default function WhyUs() {
  return (
    <section id="why-us" className="why-us">
      <div className="container">
        <SectionTitle title="Why Us" subtitle="Why Cater With Us?" />
        <div className="row">
          {whyUs &&
            whyUs.length > 0 &&
            whyUs.map(
              (item: { id: number; title: string; content: string }) => (
                <WhyUsCard key={item.id} item={item} />
              ),
            )}
        </div>
      </div>
    </section>
  );
}
