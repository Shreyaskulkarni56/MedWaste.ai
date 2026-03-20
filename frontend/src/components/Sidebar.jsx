import {
  HomeIcon, ChatIcon, MicIcon, TextIcon, TranslateIcon,
  CameraIcon, LayersIcon, TvIcon, DocIcon, PanelIcon
} from './Icons';

export default function Sidebar({ isCollapsed, toggleSidebar, activePage, setActivePage }) {
  const menuItems = [
    { type: 'link', id: 'home', label: 'Home', icon: <HomeIcon /> },
    { type: 'header', label: 'Playground' },
    { type: 'link', id: 'chat', label: 'Chat...', icon: <ChatIcon />, badge: 'New', badgeColor: 'blue' },
    { type: 'link', id: 'tts', label: 'Text to Speech', icon: <TextIcon /> },
    { type: 'link', id: 'stt', label: 'Speech to Text', icon: <MicIcon /> },
    { type: 'link', id: 'translate', label: 'Translate', icon: <TranslateIcon /> },
    { type: 'link', id: 'vision', label: 'Vision', icon: <CameraIcon /> },
    { type: 'header', label: 'Products' },
    { type: 'link', id: 'agents', label: 'Conversational Agents', icon: <LayersIcon /> },
    { type: 'link', id: 'dubbing', label: 'Video Dubbing', icon: <TvIcon />, badge: 'Beta', badgeColor: 'purple' },
  ];

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-brand">medwaste.ai</h2>
        <button className="sidebar-collapse-btn" onClick={toggleSidebar}>
          <PanelIcon />
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => {
          if (item.type === 'header') {
            return <div key={index} className="sidebar-section-title">{item.label}</div>;
          }
          return (
            <button
              key={item.id}
              className={`sidebar-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => {
                if (item.id === 'translate') {
                  if (setActivePage) setActivePage('home');
                  setTimeout(() => {
                    const el = document.getElementById('translate-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 50);
                } else {
                  if (setActivePage) setActivePage(item.id);
                }
              }}
            >
              <span className="sidebar-item-icon">{item.icon}</span>
              <span className="sidebar-item-label">{item.label}</span>
              {item.badge && (
                <span className={`sidebar-badge badge-${item.badgeColor}`}>{item.badge}</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-item">
          <span className="sidebar-item-icon"><DocIcon /></span>
          <span className="sidebar-item-label">Documentation</span>
        </button>
        <button className="sidebar-item">
          <span className="sidebar-item-icon avatar-initial">SI</span>
          <span className="sidebar-item-label">Sign in</span>
        </button>
      </div>
    </aside>
  );
}
