import Head from "next/head";
import React from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function Upgrade() {
    return (
        <DashboardLayout activeTab="Upgrade">
            <Head>
                <title>I am Scientist - Upgrade</title>
            </Head>

            <div className="upgrade-container">
                <div className="upgrade-header">
                    <h1>Simple, transparent pricing</h1>
                    <p>Free for educators and subscription levels to fit your needs. Over 5,000 school and district partners and growing - the award-winning, most loved, and most used AI platform in the world for education.</p>
                </div>

                <div className="pricing-grid">
                    {/* Free Plan */}
                    <div className="pricing-card free-tier">
                        <div className="pricing-plan-name">I Am Scientist Free</div>
                        <div className="pricing-price">$0</div>
                        <div className="pricing-desc">The most used and loved AI platform for educators and students.</div>
                        <button className="pricing-btn">Sign Up Free</button>

                        <div className="pricing-features-title">Free for Educators.....</div>
                        <ul className="pricing-features-list">
                            <li>All 70+ standards based, time saving AI tools for educators and growing</li>
                            <li>I Am scientist, our AI chatbot built specifically for education</li>
                            <li>All 40+ educator monitored tools for students that build AI literacy and skills</li>
                            <li>AI Slides generation with Presentation Generator exportable to Google Slides</li>
                            <li>AI image generation for educators and students powered by Adobe</li>
                        </ul>
                    </div>

                    {/* Plus Plan */}
                    <div className="pricing-card plus-tier">
                        <div className="pricing-plan-name">I Am Scientist Plus</div>
                        <div className="pricing-price">$ 8.33 <span className="price-period">/ month</span></div>
                        <div className="pricing-desc">The most used and loved AI platform for educators and students.</div>
                        <button className="pricing-btn">Sign Up Free</button>

                        <div className="pricing-features-title">Free for Educators.....</div>
                        <ul className="pricing-features-list">
                            <li>All 70+ standards based, time saving AI tools for educators and growing</li>
                            <li>I Am scientist, our AI chatbot built specifically for education</li>
                            <li>All 40+ educator monitored tools for students that build AI literacy and skills</li>
                            <li>AI Slides generation with Presentation Generator exportable to Google Slides</li>
                            <li>AI image generation for educators and students powered by Adobe</li>
                        </ul>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="pricing-card enterprise-tier">
                        <div className="pricing-plan-name">I Am Scientist Enterprise</div>
                        <div className="pricing-price">Custom</div>
                        <div className="pricing-desc">The most used and loved AI platform for educators and students.</div>
                        <button className="pricing-btn">Sign Up Free</button>

                        <div className="pricing-features-title">Free for Educators.....</div>
                        <ul className="pricing-features-list">
                            <li>All 70+ standards based, time saving AI tools for educators and growing</li>
                            <li>I Am scientist, our AI chatbot built specifically for education</li>
                            <li>All 40+ educator monitored tools for students that build AI literacy and skills</li>
                            <li>AI Slides generation with Presentation Generator exportable to Google Slides</li>
                            <li>AI image generation for educators and students powered by Adobe</li>
                        </ul>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
