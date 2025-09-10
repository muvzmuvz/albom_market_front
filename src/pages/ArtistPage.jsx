import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import AudioPlayer from "../components/AudioPlayer.jsx";

function ArtistPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [artist, setArtist] = useState(null);
    const [unAuthor, setUnAuthor] = useState(false);

    useEffect(() => {
        async function fetchArtist() {
            try {
                const response = await fetch(`http://localhost:8080/albums/${id}`, { credentials: "include" });

                if (response.status === 401) {
                    setUnAuthor(true);
                    return; // прекращаем дальнейшую обработку
                }

                const json = await response.json();
                setArtist(json);
            } catch (error) {
                console.error(error);
            }
        }
        fetchArtist();
    }, [id]);

    if (unAuthor) {
        return (
            <div className="text-center mt-20">
                <p className="text-red-500 text-xl mb-4">Вы не авторизированы</p>
                <Link to="/auth">
                    <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                        Авторизоваться
                    </button>
                </Link>
            </div>
        );
    }

    if (!artist) {
        return <p className="text-center text-gray-500 mt-10">Загрузка...</p>;
    }

    return (
        <div className="max-w-5xl mx-auto mt-10 px-4">
            <button
                onClick={() => navigate(-1)}
                className="mb-6 px-4 py-2 cursor-pointer bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
                ← Назад
            </button>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-1/2">
                    <img
                        src={`http://localhost:8080${artist.image_path}`}
                        alt={artist.title}
                        className="w-full h-96 object-cover"
                    />
                </div>

                <div className="md:w-1/2 p-8 flex flex-col justify-between">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">{artist.title}</h1>
                        <h2 className="text-xl text-gray-600 mb-6">{artist.artist}</h2>
                        <p className="text-gray-700 text-lg leading-relaxed mb-6">{artist.desc}</p>
                    </div>

                    <div className="flex items-center justify-between mt-auto border-t pt-4">
                        <span className="text-3xl font-semibold text-indigo-600">{artist.price} ₽</span>
                        <button className="cursor-pointer px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
                            Купить
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-10 bg-gray-50 p-6 rounded-2xl shadow-inner">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Предпрослушивание</h3>
                <AudioPlayer
                    src="http://localhost:8080/uploads/sample.mp3"
                    title={artist.title}
                    cover={`http://localhost:8080${artist.image_path}`}
                />
            </div>
        </div>
    );
}

export default ArtistPage;
