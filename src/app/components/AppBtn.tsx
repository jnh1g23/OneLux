import React from "react";
import { useRouter, usePathname } from "next/navigation";
import "./AppBtn.css";
export default function AppBtn({
  name,
  target,
}: {
  name: string;
  target: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const handleScrollTo = (section: string) => {
    let header: HTMLElement = document.querySelector("#header")!;
    let offset = header.offsetHeight;
    let targetEl: HTMLElement = document.querySelector("#" + section)!;
    if (pathname === "/") {
      let elementPosition = targetEl.offsetTop;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    } else {
      router.push(`/#${section}`);
    }
  };
  return (
    <a
      className="app-btn scrollto d-none d-lg-flex"
      onClick={() => handleScrollTo(target)}
    >
      {name}
    </a>
  );
}
