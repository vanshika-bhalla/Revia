import { FaChevronDown } from "react-icons/fa";
import { faq } from "../../data/faq";
import { useState } from "react";
import "./Faq.css";

export function Faq() {
  const [openId, setOpenId] = useState(null);

  function handleClick(id) {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  }
  return (
    <>
      <section className="faq-section" id="FAQ">
        <p className="sub-heading">FAQ</p>
        <p className="heading">Frequently Asked Questions </p>
        <div className="faq-container">
          {faq.map((item) => {
            return (
              <div className="faq-card" key={item.id}>
                <div className="faq-ques" onClick={() => handleClick(item.id)}>
                  <h3>{item.ques}</h3>

                  <span
                    className={openId === item.id ? "arrow rotate" : "arrow"}
                  >
                    <FaChevronDown />
                  </span>
                </div>
                {openId === item.id && (
                  <p className="faq-answer">{item.ans}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
