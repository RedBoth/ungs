import "./Header_module.css";

export default function Header() {
    return (
        <header className="header">
            <div className="header-left">
                <div className="logo">
                    <span className="logo-icon">✳️</span>
                    <span className="logo-text">Academia</span>
                </div>
            </div>

            <div className="header-right">
                <span className="user-name">Juan Pérez</span>
                <div className="user-avatar"></div>
            </div>
        </header>
    );
};