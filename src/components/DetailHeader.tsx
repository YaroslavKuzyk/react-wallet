import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

interface DetailHeaderProps {
  onBack: () => void;
  title: string;
}

export default function DetailHeader({ onBack, title }: DetailHeaderProps) {
  return (
    <div className="detail-header">
      <button className="back-button" onClick={onBack}>
        <FontAwesomeIcon icon={faArrowLeft} />
      </button>
      <h1 className="detail-title">{title}</h1>
    </div>
  );
}
