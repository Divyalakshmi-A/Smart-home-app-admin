import './Container.scss'; 

const Container = ({
  title,
  id,
  tabs = [],
  activeTab,
  onTabChange,
  actionButtons,
  children
}) => {
  return (
    <div className='container'>
      {/* Header */}
      <div className='header'>
        <div className='title-section'>
          <h2>{title}</h2>
          {id && <p className='id'>(ID: {id})</p>}
        </div>
        <div className='action-buttons'>
          {actionButtons}
        </div>
      </div>

      {/* Tabs */}
      {tabs.length > 0 && (
        <div className='tabs'>
          {tabs.map ((tab) => (
            <div
              key={tab}
              className={`tab ${tab === activeTab ? 'active' : ''}`}
              onClick={() => onTabChange (tab)}
            >
              {tab}
            </div>
          ))}
        </div>
      )}

      {/* Content */}
      <div className='content'>{children}</div>
    </div>
  );
};

export default Container;