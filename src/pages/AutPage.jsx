import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthPage({ onLogin }) {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!username || !password) {
            setError("Введите логин и пароль");
            return;
        }

        if (!isLogin && password !== confirmPassword) {
            setError("Пароли не совпадают");
            return;
        }

        try {
            const url = isLogin
                ? "http://localhost:8080/auth/login"
                : "http://localhost:8080/auth/register";

            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
                credentials: "include", // если используешь cookie
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Произошла ошибка");
                return;
            }

            if (isLogin) {
                setSuccess("Успешный вход!");

                // Сохраняем токен в localStorage (если бек возвращает токен в JSON)
                if (data.token) localStorage.setItem("token", data.token);

                onLogin?.(); // обновляем Header
                setTimeout(() => navigate("/"), 500);
            } else {
                setSuccess("Регистрация успешна! Теперь войдите");
                setIsLogin(true);
            }

            setUsername("");
            setPassword("");
            setConfirmPassword("");
        } catch (err) {
            console.error(err);
            setError("Ошибка сети");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
            <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-12 md:p-16">
                <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-8">
                    {isLogin ? "Вход в аккаунт" : "Создать аккаунт"}
                </h1>

                <div className="flex justify-center gap-6 mb-8">
                    <button
                        onClick={() => setIsLogin(true)}
                        className={`px-6 py-3 font-semibold rounded-xl transition ${
                            isLogin ? "bg-indigo-600 text-white shadow-md" : "bg-gray-200 text-gray-600"
                        }`}
                    >
                        Вход
                    </button>
                    <button
                        onClick={() => setIsLogin(false)}
                        className={`px-6 py-3 font-semibold rounded-xl transition ${
                            !isLogin ? "bg-indigo-600 text-white shadow-md" : "bg-gray-200 text-gray-600"
                        }`}
                    >
                        Регистрация
                    </button>
                </div>

                {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                {success && <p className="text-green-500 mb-4 text-center">{success}</p>}

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <input
                        type="text"
                        placeholder="Логин"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg"
                    />
                    <input
                        type="password"
                        placeholder="Пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg"
                    />
                    {!isLogin && (
                        <input
                            type="password"
                            placeholder="Подтвердите пароль"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg"
                        />
                    )}

                    <button
                        type="submit"
                        className="mt-4 px-6 py-4 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition shadow-lg text-lg font-semibold"
                    >
                        {isLogin ? "Войти" : "Зарегистрироваться"}
                    </button>
                </form>
            </div>
        </div>
    );
}
