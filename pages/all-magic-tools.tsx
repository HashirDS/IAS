import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function AllMagicTools() {
    const [isSortOpen, setIsSortOpen] = useState(false);
    const [selectedSort, setSelectedSort] = useState("Most Popular");

    return (
        <DashboardLayout activeTab="All Magic Tools">
            <div className="magic-tools-header">
                <h1>All Magic Tools</h1>
                <div className="sort-container">
                    <span>Sort By</span>
                    <div className="custom-dropdown-container">
                        <button className="dropdown-trigger" onClick={() => setIsSortOpen(!isSortOpen)}>
                            {selectedSort}
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isSortOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </button>

                        {isSortOpen && (
                            <div className="dropdown-menu">
                                <div className="dropdown-item" onClick={() => { setSelectedSort("Most Popular"); setIsSortOpen(false); }}>Most Popular</div>
                                <div className="dropdown-item" onClick={() => { setSelectedSort("Newest"); setIsSortOpen(false); }}>Newest</div>
                                <div className="dropdown-item" onClick={() => { setSelectedSort("A- Z"); setIsSortOpen(false); }}>A- Z</div>
                                <div className="dropdown-item" onClick={() => { setSelectedSort("Z-A"); setIsSortOpen(false); }}>Z-A</div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="filter-pills">
                <button className="filter-pill active">All tools</button>
                <button className="filter-pill">New</button>
                <button className="filter-pill">Custom tool</button>
                <button className="filter-pill">Planning</button>
                <button className="filter-pill">Content</button>
                <button className="filter-pill">questions</button>
                <button className="filter-pill">Intellectual Prep</button>
                <button className="filter-pill">Student Support</button>
                <button className="filter-pill">Admin</button>
            </div>

            <div className="tools-grid">
                <Link href="/ai-tools/math-story-word-problems" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card green-gradient">
                        <img src="/calculator_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Math Story Word Problems
                            </div>
                            <div className="tool-desc">Write custom math word problems based on what you're teaching and any story topic.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/writing-feedback" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card blue-gradient">
                        <img src="/marker_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Writing Feedback
                            </div>
                            <div className="tool-desc">Generate feedback on student writing based on custom criteria or a rubric.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/standards-unpacker" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card purple-gradient">
                        <img src="/apple_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Standards Unpacker
                            </div>
                            <div className="tool-desc">Unpack any standard into component parts to understand what students need...</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/sel-lesson-plan" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card blue-gradient">
                        <img src="/sel_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                SEL Lesson Plan
                            </div>
                            <div className="tool-desc">Generate a custom social emotional learning (SEL) lesson plan for students.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/text-scaffolder" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card pink-gradient">
                        <img src="/vocab_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Text Scaffolder
                            </div>
                            <div className="tool-desc">Scaffold text for readers who are behind grade level or need extra support.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/multiple-explanations" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card purple-gradient">
                        <img src="/lesson_hook_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Multiple Explanations
                            </div>
                            <div className="tool-desc">Generate additional explanations of topics that you're teaching.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/lesson-hook" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card blue-gradient">
                        <img src="/lesson_hook_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Lesson Hook
                            </div>
                            <div className="tool-desc">Get suggestions for a "hook" to engage students in your lesson...</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/informational-texts" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card pink-gradient">
                        <img src="/informational_texts_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Informational Texts
                            </div>
                            <div className="tool-desc">Generate original informational texts for your class...</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/chat-with-docs" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card blue-gradient">
                        <img src="/open_book_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Chat with Docs
                            </div>
                            <div className="tool-desc">Upload a document and have an AI-powered chat with it.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/worksheet-generator" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card purple-gradient">
                        <img src="/worksheet_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Worksheet Generator
                            </div>
                            <div className="tool-desc">Generate a worksheet based on any topic or text.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/lesson-plan" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card pink-gradient">
                        <img src="/lesson_plan_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Lesson Plan Generator
                            </div>
                            <div className="tool-desc">Generate a comprehensive lesson plan based on a standard, topic, or objective...</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/text-summarizer" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card blue-gradient">
                        <img src="/highlighter_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Text Summarizer
                            </div>
                            <div className="tool-desc">Summarize any text in whatever length you choose.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/vocab-generator" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card green-gradient">
                        <img src="/vocab_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Vocabulary List Generator
                            </div>
                            <div className="tool-desc">Generate a list of vocabulary words based on a subject, topic, or text.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/multiple-choice-quiz" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card purple-gradient">
                        <img src="/quiz_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Multiple Choice Quiz
                            </div>
                            <div className="tool-desc">Generate a multiple choice assessment, quiz, or test based on...</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/presentation-generator" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card green-gradient">
                        <img src="/presentation_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Presentation Generator
                            </div>
                            <div className="tool-desc">Generate exportable slides based on a topic, text, YouTube video, or any...</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/text-leveler" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card pink-gradient">
                        <img src="/text_leveler_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Text Leveler
                            </div>
                            <div className="tool-desc">Level any text to adapt it to fit a student's reading level / skills.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>

                <Link href="/ai-tools/text-translator" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card blue-gradient">
                        <img src="/translator_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Text Translator
                            </div>
                            <div className="tool-desc">Translate any text or uploaded document into any language.</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>



                <Link href="/ai-tools/choice-board" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card pink-gradient">
                        <img src="/choice_board_new_icon.png" alt="Icon" className="tool-icon" />
                        <div className="tool-info">
                            <div className="tool-title">
                                Choice board (UDL)
                            </div>
                            <div className="tool-desc">Create a choice board for a student assignments based on the principles of......</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>





                <Link href="/ai-tools/raina" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="tool-card purple-gradient">
                        <img src="/raina_avatar.png" alt="Icon" className="tool-icon" style={{ borderRadius: '8px' }} />
                        <div className="tool-info">
                            <div className="tool-title">
                                Chat with Raina
                            </div>
                            <div className="tool-desc">Hi! I'm Raina. I'm built for education. Ask me anything!</div>
                        </div>
                        <div className="heart-wrap" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <svg className="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                    </div>
                </Link>
            </div>
        </DashboardLayout>
    );
}
