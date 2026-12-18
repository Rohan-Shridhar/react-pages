import "./ServiceUnavailable503.css";
import PropTypes from "prop-types";
export default function ServiceUnavailable503({bgcolor, color,scaleonhover, codesize, title, titlesize, message, messagesize, homelink, buttonbgcolor, buttoncolor, buttonmessage, buttonsize}) {
  const bgColor = bgcolor || ServiceUnavailable503.defaultProps.bgcolor;
  const textColor = color || ServiceUnavailable503.defaultProps.color;
  const scaleOnHover = scaleonhover || ServiceUnavailable503.defaultProps.scaleonhover;
  const codeSize = codesize || ServiceUnavailable503.defaultProps.codesize;
  const heading = title || ServiceUnavailable503.defaultProps.title;
  const titleSize = titlesize || ServiceUnavailable503.defaultProps.titlesize;
  const messageContent = message || ServiceUnavailable503.defaultProps.message;
  const messageSize = messagesize || ServiceUnavailable503.defaultProps.messagesize;
  const homeUrl = homelink || ServiceUnavailable503.defaultProps.homelink;
  const buttonBgColor = buttonbgcolor || ServiceUnavailable503.defaultProps.buttonbgcolor;
  const buttonColor = buttoncolor || ServiceUnavailable503.defaultProps.buttoncolor;
  const buttonMessage = buttonmessage || ServiceUnavailable503.defaultProps.buttonmessage;
  const buttonSize = buttonsize || ServiceUnavailable503.defaultProps.buttonsize;

  return (
    <div className={scaleOnHover?"unavailable-page-animation":"unavailable-page"} style={{color: textColor, background: bgColor}}>
        <i className="fa-solid fa-triangle-exclamation"></i>
        <h1 style={{fontSize: codeSize}}>503</h1>
        <h2 style={{fontSize: titleSize}}>{heading}</h2>
        <p style={{fontSize: messageSize}}>{messageContent}</p>
        <button href={homeUrl} style={{backgroundColor: buttonBgColor, color: buttonColor, fontSize: buttonSize}}>{buttonMessage}</button>
    </div>
  );
}

ServiceUnavailable503.defaultProps = {
  bgcolor: "#FBF5E7",
  color: "#221D33",
  scaleonhover: false,
  codesize: "4rem",
  title: "Service Unavailable",
  titlesize: "2rem",
  message: "The server is temporarily unavailable. Please try again later.",
  messagesize: "1rem",
  homelink: "/",
  buttonbgcolor: "#1F1935",
  buttoncolor: "#FBF5E7",
  buttonmessage: "Retry",
  buttonsize: "1rem"
}

ServiceUnavailable503.propTypes = {
  bgcolor: PropTypes.string,
  color: PropTypes.string,
  scaleonhover: PropTypes.bool,
  codesize: PropTypes.string,
  title: PropTypes.string,
  titlesize: PropTypes.string,
  message: PropTypes.string,
  messagesize: PropTypes.string,
  homelink: PropTypes.string,
  buttonbgcolor: PropTypes.string,
  buttoncolor: PropTypes.string,
  buttonmessage: PropTypes.string,
  buttonsize: PropTypes.string
}
