import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import ArtistPage from "./pages/ArtistPage";
import AuthPage from "./pages/AutPage.jsx";

function App() {
    const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
    const [searchResults, setSearchResults] = useState([]);

    const handleSearch = async (query) => {
        try {
            const response = await fetch(`http://localhost:8080/albums/search?title=${encodeURIComponent(query)}`);
            const data = await response.json();
            setSearchResults(data);
            console.log("Результаты поиска:", data);
        } catch (error) {
            console.error("Ошибка поиска:", error);
        }
    };
//asdasd
    return (
        <BrowserRouter>
            <Header onSearch={handleSearch} isLoggedIn={loggedIn} />

            <Routes>
                <Route path="/" element={<HomePage results={searchResults} />} />
                <Route path="/artist/:id" element={<ArtistPage />} />
                <Route path="/auth" element={<AuthPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
