import PropTypes from 'prop-types';
import './FilledButton.scss';

const FilledButton = ({size, label, onClick, state = true, icon, iconPosition = 'left', width, height, fontSize}) => {
  const isDefault = size === 'default';
  const isDisabled = !state;

  const className = `filledButton--${size}--${isDisabled ? 'disabled' : 'enabled'}`;

  const customStyle = isDefault ? {width, height, fontSize} : undefined;

  return (
    <div className='filled-button'>
      <button
        type='button'
        className={className}
        style={customStyle}
        onClick={onClick}
        disabled={isDisabled}
      >
        {icon && iconPosition === 'left' && <span className='__icon'>{icon}</span>}
        <span className='__label'>{label}</span>
        {icon && iconPosition === 'right' && <span className='__icon'>{icon}</span>}
      </button>
    </div>
  );
};

FilledButton.propTypes = {
  'size':PropTypes.oneOf (['Small', 'Medium', 'Large', 'Default']).isRequired,
  'label':PropTypes.string.isRequired,
  'onClick':PropTypes.func,
  'state':PropTypes.bool,
  'icon':PropTypes.element,
  'iconPosition':PropTypes.oneOf (['left', 'right']),
  'width':PropTypes.string,
  'height':PropTypes.string,
  'fontSize':PropTypes.string
};

export default FilledButton;