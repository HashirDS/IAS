import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function Favorites() {
    const [activeTab, setActiveTab] = useState("Favorites");
    const [isSortOpen, setIsSortOpen] = useState(false);
    const [selectedSort, setSelectedSort] = useState("Most Popular");

    return (
        <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
            <h1 className="page-title">Favorites</h1>

            <div className="favorite-banner">
                <div className="banner-text-content">
                    <h2>Your Favorite tools apear here !</h2>
                    <p>Click the star on any tool to add it to your favorites</p>
                </div>

                <div className="banner-stars">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <svg viewBox="0 0 24 24" fill="currentColor" style={{ transform: "scale(0.7)", marginTop: "-10px" }}>
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <svg viewBox="0 0 24 24" fill="currentColor" style={{ transform: "scale(0.5)", marginTop: "20px", marginLeft: "-15px" }}>
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                </div>
            </div>
        </DashboardLayout>
    );
}

