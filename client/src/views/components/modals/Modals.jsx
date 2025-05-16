import PropTypes from 'prop-types';
import './Modal.scss';
import Button from '../Button/Button';
import {AiFillCloseCircle} from 'react-icons/ai';

const PopupModal = ({show, title, Body, onSuccess, onCancel, successLabel, cancelLabel}) => {
  if (show !== 'visible') return null;

  return (
    <div className='popup-overlay'>
      <div
        className='popup-modal'
        role='dialog'
        aria-modal='true'
        aria-labelledby='popup-title'
      >
        <button className='popup-close-icon' onClick={() => onCancel ?.()}>
          <AiFillCloseCircle />
        </button>

        <div className='popup-header'>
          <h2 id='popup-title'>{title}</h2>
        </div>

        <div className='popup-body'>
          <Body />
        </div>

        <div className='popup-buttons'>
          <Button
            size='Default'
            isFilledButton={false}
            onClick={() => onCancel ?.()}
            label={cancelLabel}
          />
          <Button
            size='Large'
            onClick={() => {
              onSuccess ?.();
              onCancel ?.();
            }}
            label={successLabel}
          />
        </div>
      </div>
    </div>
  );
};

PopupModal.propTypes = {
  'show':PropTypes.string.isRequired,
  'title':PropTypes.string.isRequired,
  'Body':PropTypes.func.isRequired,
  'onSuccess':PropTypes.func.isRequired,
  'onCancel':PropTypes.func.isRequired,
  'successLabel':PropTypes.string,
  'cancelLabel':PropTypes.string
};

PopupModal.defaultProps = {
  'successLabel':'Submit',
  'cancelLabel':'Cancel'
};

export default PopupModal;
