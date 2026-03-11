import Head from "next/head";
import Link from "next/link";
import React, { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function Chatbot() {
    const [message, setMessage] = useState("");
    const [showActionMenu, setShowActionMenu] = useState(false);
    const [selectedModel, setSelectedModel] = useState("Fastest");
    const [showModelMenu, setShowModelMenu] = useState(false);

    return (
        <DashboardLayout activeTab="Chatbot">
            <div className="chatbot-layout">
                <Head>
                    <title>I am Scientist - Chatbot</title>
                    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
                </Head>

                <main className="chatbot-main">
                    {/* Header Section */}
                    <header className="chatbot-header">
                        <div className="model-selector">
                            <span>Model</span>
                            <div style={{ position: 'relative' }}>
                                <div className="model-dropdown" onClick={() => setShowModelMenu(!showModelMenu)}>
                                    {selectedModel}
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </div>
                                {showModelMenu && (
                                    <div className="model-menu">
                                        <div className={`model-menu-item ${selectedModel === 'Fastest' ? 'active' : ''}`} onClick={() => { setSelectedModel('Fastest'); setShowModelMenu(false); }}>Fastest</div>
                                        <div className={`model-menu-item ${selectedModel === 'Smartest' ? 'active' : ''}`} onClick={() => { setSelectedModel('Smartest'); setShowModelMenu(false); }}>Smartest</div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </header>

                    {/* Content Section */}
                    <div className="chatbot-content">
                        <img src="/raina_avatar.png" alt="Raina Avatar" className="chatbot-avatar" />
                        <h1 className="chatbot-title">Hello ! I am AI Scientist.</h1>
                        <h2 className="chatbot-subtitle">Made for Schools</h2>

                        <div className="chatbot-message">
                            Hello! My name is Raina, your AI instructional coach. You can ask any questions related to best practices in teaching or your work in a school building. Feel free to ask me for ideas for your classroom, research on best practices in pedagogy, behavior management strategies, or any general advice! The more specific your questions, the better my responses will be. How can I help you today?
                        </div>

                        <div className="chatbot-message-actions">
                            <button className="chatbot-action-btn">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                                Copy
                            </button>
                            <button className="chatbot-action-btn">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                                Read Aloud
                            </button>
                            <button className="chatbot-action-btn">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                Export
                            </button>
                            <button className="chatbot-action-btn">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>
                                More
                            </button>
                        </div>

                        <div className="chatbot-input-area">
                            <div style={{ position: 'relative' }}>
                                <button className="chatbot-action-primary" onClick={() => setShowActionMenu(!showActionMenu)}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                                    Action
                                </button>

                                {showActionMenu && (
                                    <div className="action-menu-dropdown">
                                        <div className="action-menu-item">Translate</div>
                                        <div className="action-menu-item">Questions</div>
                                        <div className="action-menu-item">Length</div>
                                        <div className="action-menu-item">Summarize</div>
                                        <div className="action-menu-item">Custom</div>
                                    </div>
                                )}
                            </div>

                            <div className="chatbot-input-wrapper">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
                                <input
                                    type="text"
                                    placeholder="Send a Message"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                />
                                <div className="chatbot-input-icons">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Sidebar Section */}
                <aside className="chatbot-sidebar">
                    <div className="chatbot-sidebar-header">
                        <h2>History</h2>
                        <button className="chatbot-new-btn">+</button>
                    </div>
                    {/* Future history items go here */}
                </aside>
            </div>
        </DashboardLayout>
    );
}
