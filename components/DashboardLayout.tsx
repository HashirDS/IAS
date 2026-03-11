import Link from "next/link";
import { ReactNode, useState } from "react";

interface DashboardLayoutProps {
    children: ReactNode;
    activeTab?: string;
    onTabChange?: (tabName: string) => void;
}

export default function DashboardLayout({ children, activeTab = "Favorites", onTabChange }: DashboardLayoutProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const sidebarItems = [
        { name: "Favorites", icon: <path d="M12 5v14m-7-7h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /> },
        { name: "Recommended for you", icon: <path d="M12 2L2 22l10-4 10 4L12 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /> },
        { name: "All Magic Tools", icon: <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /> },
        { name: "Chatbot", icon: <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /> },
        { name: "History", icon: <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /> },
        { name: "Training", icon: <path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /> },
        { name: "Upgrade", icon: <path d="M5 10l7-7m0 0l7 7m-7-7v18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /> },
        { name: "Logout", icon: <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /> }
    ];

    const isNestedPage = !onTabChange; // If there's no onTabChange handler, assume we're on a nested page like lesson-plan

    return (
        <div className="dashboard-layout">
            {/* ── ROW 1: Full-width global header (Logo | Profile + Lang) ── */}
            <header className="global-header">
                <div className="header-logo-cell">
                    <button className="mobile-menu-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                    <img
                        src="/iamscientist_logo_1772623840684.png"
                        alt="I Am Scientist Logo"
                        className="sidebar-logo"
                    />
                </div>
                <div className="header-profile-cell">
                    <div className="profile-section">
                        <span className="profile-name">Dr. Ali</span>
                        <img
                            src="/avatar_dr_ali_1772626787534.png"
                            alt="Dr. Ali"
                            className="profile-avatar"
                        />
                    </div>
                    <div className="lang-selector">
                        <img src="https://flagcdn.com/w20/us.png" alt="US Flag" className="flag-icon" />
                        <span>English</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </div>
                </div>
            </header>

            {/* ── ROW 2: Sidebar + Main ── */}
            <div className="dashboard-body">

                {/* Sidebar */}
                <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
                    <div className="sidebar-menu">
                        {sidebarItems.map((item) => {
                            let linkHref = "#";
                            if (item.name === "Favorites") linkHref = "/favorites";
                            if (item.name === "All Magic Tools") linkHref = "/all-magic-tools";
                            if (item.name === "Chatbot") linkHref = "/chatbot";
                            if (item.name === "Upgrade") linkHref = "/upgrade";

                            return (
                                <Link key={item.name} href={linkHref} style={{ textDecoration: 'none' }}>
                                    <div className={`menu-item ${activeTab === item.name ? "active" : ""}`}>
                                        <div className="menu-icon">
                                            <svg viewBox="0 0 24 24" fill="none">
                                                {item.icon}
                                            </svg>
                                        </div>
                                        <span>{item.name}</span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </aside>

                {/* Main Wrapper */}
                <div className="main-wrapper">

                    {/* Sub-header (Top Nav) */}
                    {(activeTab !== "Chatbot" && activeTab !== "Upgrade") && (
                        <header className="top-nav">
                            <div className="search-container">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <defs>
                                        <linearGradient id="searchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#2E98FC" />
                                            <stop offset="100%" stopColor="#E01CF4" />
                                        </linearGradient>
                                    </defs>
                                    <circle cx="11" cy="11" r="8" stroke="url(#searchGrad)"></circle>
                                    <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="url(#searchGrad)"></line>
                                </svg>
                                <input type="text" placeholder="Search ..." />
                            </div>
                            <div className="nav-actions">
                                <button className="magic-student-btn">Magic Student</button>
                                <button className="magic-school-btn">Magic School</button>
                            </div>
                        </header>
                    )}

                    {/* Main Content Area */}
                    <main className={`page-content ${activeTab === 'Chatbot' ? 'chatbot-tab' : ''} ${isNestedPage ? 'nested-page' : ''}`} style={{
                        overflow: activeTab === 'Chatbot' ? 'hidden' : 'auto',
                        display: activeTab === 'Chatbot' ? 'flex' : 'block'
                    }}>
                        {children}
                    </main>
                </div>{/* /main-wrapper */}
            </div>{/* /dashboard-body */}
        </div>
    );
}
