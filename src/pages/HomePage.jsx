import Card from "../components/Card.jsx";
import { useEffect, useState } from "react";

export default function HomePage({ results }) {
    const [data, setData] = useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                const res = await fetch('http://localhost:8080/albums');
                const json = await res.json();
                setData(json);
            } catch (err) {
                console.log(err);
            }
        }

        fetchData();
    }, []);

    const displayData = results && results.length > 0 ? results : data;

    return (
        <div className="min-h-screen  p-6">
            {/* Заголовок */}
            <h1 className="text-4xl font-extrabold text-center mb-8 text-gray-900">
                {results && results.length > 0
                    ? `Результаты поиска (${results.length})`
                    : "Каталог альбомов"}
            </h1>

            {/* Сообщение если ничего не найдено */}
            {displayData.length === 0 ? (
                <p className="text-center text-gray-500 text-lg mt-10">
                    Ничего не найдено.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {displayData.map((item) => (
                        <Card
                            key={item.id}
                            title={item.title}
                            artist={item.artist}
                            price={item.price}
                            desc={item.desc}
                            image_path={item.image_path}
                            id={item.id}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
