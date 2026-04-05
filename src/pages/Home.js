import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Home = () => {
  
    const [items, setItems] = useState([]);

    
    useEffect(() => {
        loadData();
    }, []); 
    function loadData() {
        axios.get("http://localhost:5000/cargos")
            .then(response => {
                setItems(response.data);
                console.log("Загружено:", response.data);
            })
            .catch(error => console.error("Ошибка загрузки:", error));
    }


    function deleteItem(id) {
        axios.delete(`http://localhost:5000/cargos/${id}`)
            .then(() => {
                console.log(`Груз ${id} удален`);
                setItems(items.filter(item => item.id !== id));
            })
            .catch(error => console.error("Ошибка удаления:", error));
    }

    return (
        <div>
            <h1>Список грузов:</h1>
            
            {items.length === 0 ? (
                <p>Грузов нет.</p>
            ) : (
                <ul>
                    {items.map(item => (
                        <li key={item.id}>
                            <Link to={`/detail/${item.id}`}>{item.name}</Link>
                            <button 
                                onClick={() => deleteItem(item.id)} 
                                style={{ marginLeft: "10px" }}
                            >
                                Удалить
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            
            <Link to="/add">Добавить груз</Link>
            
            
        </div>
    );
};

export default Home;