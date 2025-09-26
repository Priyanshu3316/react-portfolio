import { motion } from "motion/react";
import "../../Style/Education.scss";
import data from "../../services/contents/qualification.json"; // Education data
import graduate from "../../services/contents/certificates.json"; // Will now be Experience data
import { QualificationContent } from "../Reusable comp/QualificationContent";
import { RiGraduationCapFill } from "react-icons/ri";
import { GrCertificate } from "react-icons/gr"; // We'll keep the icon but repurpose
import { Headline } from "../Reusable comp/Headline";
import { useState } from "react";
import { viewVariantXM, viewVariantXP } from "../Reusable comp/Variant";

export const Education = () => {
  const [show, setShow] = useState(false); // false = Experience first, true = Education

  return (
    <>
      <div className="container my-2 py-5 overflow-hidden">
        <Headline headingTwo="Qualifications" para="Things I Did & Learned" />
        <div className="my-3">
          <div
            className="d-flex justify-content-around"
            onClick={() => setShow(!show)}
          >
            <QualificationContent
              text="Experience"
              icon={<GrCertificate />}
              color={!show ? "pinkColor" : ""}
            />
            <QualificationContent
              text="Education"
              icon={<RiGraduationCapFill />}
              color={show ? "pinkColor" : ""}
            />
          </div>
          <div className="my-3">
            {show ? <PastKnowledge /> : <Experience />}
          </div>
        </div>
      </div>
    </>
  );
};

// Education Section (PastKnowledge)
const PastKnowledge = () => {
  return (
    <div className="mx-auto fixedWidth">
      <ul className="list-unstyled px-0">
        {data.map((curt, index) => {
          const { title, source, year, id } = curt;
          const isLast = index === data.length - 1;

          return (
            <li
              className={`row position-relative gx-5 overflow-hidden`}
              key={id}
            >
              <div
                className={`col-6 col-lg-6 ${
                  id % 2 === 0 ? "order-1 text-end pe-0" : "order-0 ps-0"
                }`}
              >
                <motion.div
                  variants={id % 2 === 0 ? viewVariantXM : viewVariantXP}
                  initial="hidden"
                  whileInView="show"
                  exit="exit"
                  viewport={{ amount: 0.5 }}
                >
                  <p className="fw-bold mb-0">{title}</p>
                  <p>{source}</p>
                  <div className="pt-2">
                    <p>{year}</p>
                  </div>
                </motion.div>

                <div
                  className={`dot ${id % 2 === 0 ? "start-50" : "end-50"} top-0`}
                ></div>

                {!isLast && (
                  <div
                    className={`line ${
                      id % 2 === 0 ? "start-50" : "end-50"
                    } top-0 translate-middle-x`}
                  ></div>
                )}
              </div>

              <div className="col-6"></div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

// Experience Section 
const Experience = () => {
  return (
    <div className="mx-auto fixedWidth">
      <ul className="list-unstyled px-0">
        {graduate.map((curt, index) => {
          const { title, company, year, id } = curt; 
          const isLast = index === graduate.length - 1;

          return (
            <li
              key={id}
              className="row position-relative gx-5 overflow-hidden"
            >
              <div
                className={`col-6 col-lg-6 ${
                  id % 2 === 0 ? "order-1 text-end pe-0" : "order-0 ps-0"
                }`}
              >
                <motion.div
                  variants={id % 2 === 0 ? viewVariantXM : viewVariantXP}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  transition={{ duration: 0.5, ease: "linear" }}
                  viewport={{ amount: 0.5 }}
                >
                  <p className="fw-bold mb-0">{title}</p>
                  <p>{company}</p>
                  <div className="pt-2">
                    <p>{year}</p>
                  </div>
                </motion.div>

                {!isLast && (
                  <div
                    className={`line ${
                      id % 2 === 0 ? "start-50" : "end-50"
                    } top-0 translate-middle-x`}
                  ></div>
                )}

                <div
                  className={`dot ${id % 2 === 0 ? "start-50" : "end-50"} top-0`}
                ></div>
              </div>
              <div className="col-6"></div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
