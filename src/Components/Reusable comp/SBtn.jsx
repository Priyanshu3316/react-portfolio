import { FaArrowRight } from "react-icons/fa";

export const SBtn = ({
  text,
  modal,
  page,
  onClick,
  red,
  className,
  color,
  type, // can be "button", "submit", or "reset"
  download, // NEW prop for PDF download
}) => {
  const isFormButton = ["submit", "reset", "button"].includes(type);

  // If download prop exists, always render an <a> tag for downloading
  if (download) {
    return (
      <a
        href={download}
        download
        className={`CommonBtn ${className} ${red ? "selectedRed" : ""}`}
      >
        <div className="wrappers">
          <span className="shine-text">{text}</span>
          <div className="btn-hack"></div>
        </div>
      </a>
    );
  }

  // Normal behavior for buttons/links
  return (
    <>
      {isFormButton ? (
        <button
          type={type}
          className={`CommonBtn ${className} ${red ? "selectedGreen" : ""}`}
          data-bs-toggle={modal}
          data-bs-target={page}
          onClick={onClick}
        >
          <div className="wrappers">
            <span className="shine-text">{text}</span>
            <div className="btn-hack"></div>
          </div>
        </button>
      ) : (
        <a
          className={`CommonBtn ${className} ${red ? "selectedRed" : ""}`}
          data-bs-toggle={modal}
          data-bs-target={page}
          onClick={onClick}
        >
          <div className="wrappers">
            <span className="shine-text">{text}</span>
            <div className="btn-hack"></div>
          </div>
        </a>
      )}
    </>
  );
};
