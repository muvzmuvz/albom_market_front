import { useRef, useState, useEffect } from "react";
import { Play, Pause, Volume2 } from "lucide-react"; // иконка громкости

function AudioPlayer({ src, title, cover }) {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [volume, setVolume] = useState(1); // по умолчанию 100%

    useEffect(() => {
        const audio = audioRef.current;

        const updateTime = () => {
            setCurrentTime(audio.currentTime);
            setProgress((audio.currentTime / audio.duration) * 100 || 0);
        };

        const setAudioData = () => {
            setDuration(audio.duration);
        };

        audio.addEventListener("timeupdate", updateTime);
        audio.addEventListener("loadedmetadata", setAudioData);

        return () => {
            audio.removeEventListener("timeupdate", updateTime);
            audio.removeEventListener("loadedmetadata", setAudioData);
        };
    }, []);

    const togglePlay = () => {
        const audio = audioRef.current;
        if (isPlaying) {
            audio.pause();
        } else {
            audio.play();
        }
        setIsPlaying(!isPlaying);
    };

    const formatTime = (time) => {
        if (isNaN(time)) return "0:00";
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60).toString().padStart(2, "0");
        return `${minutes}:${seconds}`;
    };

    const handleSeek = (e) => {
        const audio = audioRef.current;
        const width = e.target.clientWidth;
        const clickX = e.nativeEvent.offsetX;
        const seekTime = (clickX / width) * duration;
        audio.currentTime = seekTime;
    };

    const handleVolumeChange = (e) => {
        const audio = audioRef.current;
        const newVolume = parseFloat(e.target.value);
        audio.volume = newVolume;
        setVolume(newVolume);
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row items-center gap-6">
            {/* Обложка */}
            {cover && (
                <img
                    src={cover}
                    alt="cover"
                    className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-xl shadow-md"
                />
            )}

            {/* Инфо + контролы */}
            <div className="flex-1 flex flex-col w-full">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>

                {/* Прогресс бар */}
                <div
                    className="w-full h-2 bg-gray-200 rounded-full cursor-pointer mb-2"
                    onClick={handleSeek}
                >
                    <div
                        className="h-2 bg-blue-600 rounded-full"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

                {/* Время */}
                <div className="flex justify-between text-sm text-gray-500 mb-2">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                </div>

                {/* Контролы: Play/Pause + Громкость */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={togglePlay}
                        className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
                    >
                        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                    </button>

                    <div className="flex items-center gap-2">
                        <Volume2 size={20} className="text-gray-600" />
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={volume}
                            onChange={handleVolumeChange}
                            className="w-24 md:w-32"
                        />
                    </div>
                </div>
            </div>

            <audio ref={audioRef} src={src}></audio>
        </div>
    );
}

export default AudioPlayer;
