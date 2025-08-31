import { useEffect, useState } from 'react';
import './scss/Clock.scss'
const Saat = () => {
    const [clock, setClock] = useState("");

    useEffect(() => {
        const getTime = () => {
            fetch('https://timeapi.io/api/Time/current/zone?timeZone=Europe/Istanbul')
                .then((res) => {
                    if (!res.ok) throw new Error("API Hatası");
                    return res.json();
                })
                .then((data) => setClock(data.time))
                .catch((err) => console.error("Saat alınamadı:", err));
        };

        getTime();

        const interval = setInterval(getTime, 1000);

        return () => clearInterval(interval);

    }, []);

    return (
        <div className='MainDivSaat'>
            <p className='Saat'>{clock ? clock : "Yükleniyor..."}</p>
        </div>
    );
};

export default Saat;
