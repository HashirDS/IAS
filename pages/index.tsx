import Image from "next/image";
import Link from "next/link";

export default function Home() {
    return (
        <div className="container">
            {/* Main Logo Box */}
            <header className="header">
                <div className="logo-wrapper">
                    <img
                        src="/iamscientist_logo_1772623840684.png"
                        alt="I Am Scientist Logo"
                        className="logo-img"
                    />
                </div>

                <h1 className="main-prompt">I will be using I Am Scientist as:</h1>
            </header>

            {/* Selection Cards */}
            <div className="cards-container">
                {/* Student Card */}
                <Link href="/signup" className="role-card" style={{ textDecoration: 'none' }}>
                    <div className="icon-wrapper">
                        <img
                            src="/student_backpack_icon_1772623860722.png"
                            alt="Student Backpack Icon"
                            className="card-icon"
                        />
                    </div>
                    <h2 className="card-title">A Student</h2>
                    <p className="card-subtitle">(Under age 18)</p>
                </Link>

                {/* Educator Card */}
                <Link href="/signup" className="role-card" style={{ textDecoration: 'none' }}>
                    <div className="icon-wrapper">
                        <img
                            src="/educator_briefcase_icon_1772623884153.png"
                            alt="Educator Briefcase Icon"
                            className="card-icon"
                        />
                    </div>
                    <h2 className="card-title">An Educator</h2>
                    <p className="card-subtitle">(Age 18+)</p>
                </Link>
            </div>

            {/* Footer Policy & Language */}
            <footer className="footer">
                <p className="policy-text">
                    By continuing, you consent to the <a href="#" className="pink-link">privacy policy</a> and <a href="#" className="pink-link">terms of service</a>
                </p>
                <div className="language-selection">
                    <p className="lang-text">Change language:</p>
                </div>
            </footer>
        </div>
    );
}
