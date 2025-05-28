import PropTypes from 'prop-types';
import {IoIosClose} from 'react-icons/io';

import Button from '../Button/Button';

import './Modal.scss';

/**
 * PopupModal component that renders a modal dialog with a title, body, and action buttons.
 *
 * @param {Object} props
 * @param {'visible'|'hidden'} props.show        - Controls visibility of the modal; renders only when 'visible'.
 * @param {string} props.title                   - Title text displayed in the modal header.
 * @param {React.ElementType} props.Body         - React component to render as the modal body content.
 * @param {Function} props.onSuccess             - Callback invoked when the success button is clicked.
 * @param {Function} props.onCancel              - Callback invoked when the cancel button or close icon is clicked.
 * @param {string} [props.successLabel='Submit'] - Label text for the success button.
 * @param {string} [props.cancelLabel='Cancel']  - Label text for the cancel button.
 *
 * @returns {JSX.Element|null} The modal JSX or null if hidden.
 */
const PopupModal = ({
  show,
  title,
  // eslint-disable-next-line no-unused-vars
  Body,
  onSuccess,
  onCancel,
  successLabel,
  cancelLabel
}) => {
  // Only render when show prop is 'visible'
  if (show !== 'visible') return null;


  /**
 * PopupModal Usage Example:
 * 
 * const [showModal, setShowModal] = React.useState('hidden');
 * 
 * <PopupModal
 *   show={showModal}                      // 'visible' or 'hidden'
 *   title="Confirm Action"                // Modal title text
 *   Body={() => <p>Are you sure you want to proceed?</p>}  // Body content as a React component
 *   onSuccess={() => console.log('Success!')}               // Success button handler
 *   onCancel={() => setShowModal('hidden')}                 // Cancel/close handler
 *   successLabel="Submit"                // (optional) success button text
 *   cancelLabel="Cancel"                 // (optional) cancel button text
 * />
 * 
 * // To open modal:
 * setShowModal('visible');
 * 
 * // To close modal:
 * setShowModal('hidden');
 */
  return (
    <div className='popup-overlay'>
      <div
        className='popup-modal'
        role='dialog'
        aria-modal='true'
        aria-labelledby='popup-title'
      >
        {/* Close icon button in top-right */}
        <button
          className='popup-close-icon'
          onClick={() => onCancel ?.()}
          aria-label='Close modal'
        >
          <IoIosClose />
        </button>

        {/* Modal header with title */}
        <div className='popup-header'>
          <h3 id='popup-title'>{title}</h3>
        </div>

        {/* Modal body rendering passed-in component */}
        <div className='popup-body'>
          <Body />
        </div>

        {/* Action buttons container */}
        <div className='popup-buttons'>
          {/* Cancel button (outlined) */}
          <Button
            size='Small'
            onClick={() => {
              onSuccess ?.();
              onCancel ?.();
            }}
            label={successLabel}
          />
          {/* Success button (filled) */}
          <Button
            size='Small'
            isFilledButton={false}
            onClick={() => onCancel ?.()}
            label={cancelLabel}
          />
        </div>
      </div>
    </div>
  );
};

// Prop types validation
PopupModal.propTypes = {
  'show':PropTypes.string.isRequired,
  'title':PropTypes.string.isRequired,
  'Body':PropTypes.elementType.isRequired,
  'onSuccess':PropTypes.func.isRequired,
  'onCancel':PropTypes.func.isRequired,
  'successLabel':PropTypes.string,
  'cancelLabel':PropTypes.string
};

// Default prop values
PopupModal.defaultProps = {
  'successLabel':'Submit',
  'cancelLabel':'Cancel'
};

export default PopupModal;