import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Header({ onSearch }) {
    const [query, setQuery] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState({
        username: "",
        avatar: "https://i.pravatar.cc/40", // заглушка
    });

    // Проверяем токен в localStorage при монтировании
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setIsLoggedIn(true);
            // можно запросить данные пользователя
            // fetchUserData(token)
        }
    }, []);

    // Функция для обновления Header после логина
    const handleLogin = () => {
        const token = localStorage.getItem("token");
        setIsLoggedIn(!!token);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (onSearch && query.trim() !== "") {
            onSearch(query);
        }
    };

    return (
        <header className="bg-white shadow-md px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
            <Link to="/">
                <div className="text-2xl font-bold text-indigo-600 flex-shrink-0">
                    MusicApp
                </div>
            </Link>

            <form
                onSubmit={handleSearch}
                className="flex flex-1 max-w-xl w-full md:mx-6"
            >
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Поиск исполнителей или альбомов..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                />
                <button
                    type="submit"
                    className="cursor-pointer px-4 py-2 bg-indigo-600 text-white rounded-r-lg hover:bg-indigo-700 transition"
                >
                    Найти
                </button>
            </form>

            {isLoggedIn ? (
                <div className="flex items-center gap-4">
                    <img
                        src={user.avatar}
                        alt="avatar"
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <Link
                        to="/profile"
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                    >
                        Профиль
                    </Link>
                </div>
            ) : (
                <Link to="/auth">
                    <button className="cursor-pointer px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition flex-shrink-0">
                        Авторизоваться
                    </button>
                </Link>
            )}
        </header>
    );
}

export default Header;
