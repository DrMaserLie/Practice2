import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';


const STATUS_OPTIONS = [
    'Создан',
    'В обработке',
    'В пути',
    'Прибыл',
    'Принят'
];

const Detail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    

    const [item, setItem] = useState({
        name: '',
        weight: '',
        origin: '',
        destination: ''
    });
    const [stat, setStat] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        axios.get(`http://localhost:5000/cargos/${id}`)
            .then(response => {
                const data = response.data;
                console.log("Загруженный груз:", data);
                

                setItem({
                    name: data.name || '—',
                    weight: data.weight || '—',
                    origin: data.origin || '—',
                    destination: data.destination || '—'
                });
                
                // Устанавливаем статус
                setStat(data.stat || 'Создан');
                setDescription(data.description || '');
                setLoading(false);
            })
            .catch(error => {
                console.error("Ошибка загрузки:", error);
                alert("Не удалось загрузить данные груза");
                setLoading(false);
            });
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.patch(`http://localhost:5000/cargos/${id}`, { 
            stat: stat,
            description: description 
        })
        .then(response => {
            console.log("Обновлено:", response.data);
            navigate('/');
        })
        .catch(error => {
            console.error("Ошибка обновления:", error);
            alert("Не удалось сохранить изменения");
        });
    };

    return (
    <div>
        <h1>Детали груза</h1>
        
        <p><strong>Название:</strong> {item.name}</p>
        
        <p><strong>Вес, кг:</strong> {item.weight}</p>
        <p><strong>Откуда:</strong> {item.origin}</p>
        <p><strong>Куда:</strong> {item.destination}</p>
        
        <form onSubmit={handleSubmit}>
            <label>
                <strong>Статус:</strong>
                <select 
                    value={stat} 
                    onChange={(e) => setStat(e.target.value)}
                    style={{ marginLeft: '10px' }}
                >
                    {STATUS_OPTIONS.map(option => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
            </label>
            <br /><br />
            
            <label>
                <strong>Описание:</strong>
                <br />
                <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="4"
                    cols="50"
                    style={{ marginTop: '5px' }}
                />
            </label>
            <br /><br />
            
            <button type="submit">Сохранить</button>
            <button 
                type="button" 
                onClick={() => navigate('/')} 
                style={{ marginLeft: '10px' }}
            >
                Отмена
            </button>
        </form>
    </div>
);
};

export default Detail;