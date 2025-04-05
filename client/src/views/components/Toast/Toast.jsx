import {toast} from 'react-toastify';

/**
 * Toast notifier for :-
 * - Success
 * - Error
 * - Warning
 * - Info
 * 
 * @param {String} message - The message to be displayed in the toast notification
 * @param {String} type - The type of toast notification (Success, Error, Warning, Info)
 */
const Toast = (message, type) => {

  // Using Switch case to handle the different types of toast notifications
  // and their respective styles
  switch (type) {
    case 'Success':
      toast.success (message, {
        'position':'top-right',
        'autoClose':2000,
        'hideProgressBar':false,
        'icon':true,
        'style':{
          'color':'black',
          'fontSize':'13px',
          'borderRadius':'5px'
        }
      });
      break;
    case 'Error':
      toast.error (message, {
        'position':'top-right',
        'autoClose':2000,
        'hideProgressBar':false,
        'icon':true,
        'style':{
          'color':'black',
          'fontSize':'13px',
          'borderRadius':'5px'
        }
      });
      break;
    case 'Warning':
      toast.warning (message, {
        'position':'top-right',
        'autoClose':2000,
        'hideProgressBar':false,
        'icon':true,
        'style':{
          'color':'black',
          'fontSize':'13px',
          'borderRadius':'5px'
        }
      });
      break;
    case 'Info':
      toast.info (message, {
        'position':'top-right',
        'autoClose':2000,
        'hideProgressBar':false,
        'icon':true,
        'style':{
          'color':'black',
          'fontSize':'13px',
          'borderRadius':'5px'
        }
      });
      break;
    default:
      toast.info (message, {
        'position':'top-right',
        'autoClose':2000,
        'hideProgressBar':false,
        'icon':true,
        'style':{
          'color':'black',
          'fontSize':'13px',
          'borderRadius':'5px'
        }
      });
      break;
  }

};

export default Toast;