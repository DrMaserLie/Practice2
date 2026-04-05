import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Form = () => {
    const nameRef = useRef(null);
    const descriptionRef = useRef(null);
    const weightRef = useRef(null);
    const originRef = useRef(null);
    const destinationRef = useRef(null);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const weightValue = Number(weightRef.current.value);
        if (weightValue <= 0) {
        alert("Некорректное значение веса");
        weightRef.current.focus();
        return;
    }
        const dataToSend = {
            name: nameRef.current.value,
            description: descriptionRef.current.value,
            weight: weightRef.current.value,
            origin: originRef.current.value,
            destination: destinationRef.current.value,
        };

        axios.post("http://localhost:5000/cargos", dataToSend)
            .then(response => {
                console.log("Добавленный груз:", response.data);
                nameRef.current.value = ''; 
                descriptionRef.current.value = '';
                weightRef.current.value = '';
                originRef.current.value = '';
                destinationRef.current.value = '';
                navigate('/'); 
            })
            .catch(error => {

                console.error("Ошибка создания:", error);
                alert("Не удалось добавить груз. Смотрите консоль для деталей.");
            });
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Название:
                <input type="text" ref={nameRef} required />
            </label>
            <br />
            <label>
                Описание:
                <input type="text" ref={descriptionRef} required />
            </label>
            <br />
            <label>
                Вес:
                <input type="number" ref={weightRef} required min="0" step="any"/>

            </label>
            <br />
            <label>
                Пункт отправки:
                <input type="text" ref={originRef} required />
            </label>
            <br />
            <label>
                Пункт назначения:
                <input type="text" ref={destinationRef} required />
            </label>
            <br />
            <button type="submit">Добавить</button>
        </form>
    );
};

export default Form;