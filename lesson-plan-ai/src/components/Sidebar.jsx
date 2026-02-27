import { useState } from "react";

function Sidebar({ conversations, activeId, onSelect, onNewChat }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "sidebar--collapsed" : ""}`}>
      {/* Header */}
      <div className="sidebar__header">
        {!collapsed && (
          <div className="sidebar__brand">
            <div className="sidebar__logo">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="sidebar__title">EduGenie</span>
          </div>
        )}
        <button
          className="sidebar__toggle"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {collapsed ? (
              <path d="M9 18l6-6-6-6" />
            ) : (
              <path d="M15 18l-6-6 6-6" />
            )}
          </svg>
        </button>
      </div>

      {/* New Chat Button */}
      <button className="sidebar__new-chat" onClick={onNewChat}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12h14" />
        </svg>
        {!collapsed && <span>New Lesson</span>}
      </button>

      {/* Conversation List */}
      {!collapsed && (
        <div className="sidebar__conversations">
          <div className="sidebar__section-label">Recent</div>
          {conversations.length === 0 && (
            <p className="sidebar__empty">No conversations yet</p>
          )}
          {conversations.map((conv) => (
            <button
              key={conv.id}
              className={`sidebar__conv-item ${conv.id === activeId ? "sidebar__conv-item--active" : ""}`}
              onClick={() => onSelect(conv.id)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
              <span className="sidebar__conv-title">{conv.title}</span>
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
