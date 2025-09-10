import {Link,} from "react-router-dom";

export default function Card({ title, artist, price, desc, image_path, id }) {
    return (
        <Link to={`/artist/${id}`}>
        <div className="max-w-sm bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <img
                src={`http://localhost:8080${image_path}`}
                alt={title}
                className="w-full h-48 object-cover"
            />
            <div className="p-4">
                <h1 className="text-xl font-semibold text-gray-800 mb-2">{title}</h1>
                <h2 className="text-md text-gray-600 mb-2">Исполнитель: <span className="font-medium">{artist}</span></h2>
                <p className="text-gray-700 text-sm mb-2">{desc || "Описание отсутствует"}</p>
                <p className="text-lg font-bold text-indigo-600">{price} ₽</p>
            </div>
        </div>
        </Link>

    );
}
