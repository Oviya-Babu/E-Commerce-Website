import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import "./BackButton.css";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button className="page-back-button" type="button" onClick={() => navigate(-1)}>
      <FiArrowLeft />
      Back
    </button>
  );
}

export default BackButton;
