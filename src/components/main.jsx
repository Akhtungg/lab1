import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Main = () => {
    const [data, setData] = useState([]);
    const [formData, setFormData] = useState({ name: '', description: '', price: '' });

    useEffect(() => {
        axios.get('https://68dfd5b1898434f413591794.mockapi.io/catalog')
            .then(response => {
                setData(response.data);
            })
            .catch(error => {
                console.error('Ошибка при выполнении запроса:', error);
            });
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('https://68dfd5b1898434f413591794.mockapi.io/catalog', FormData)
            .then(response => {
                setData([...data, response.data]);
                setFormData({ name: '', description: '', price: '' });
            })
            .catch(error => console.error('Ошибка при отправке данных:', error))
    };

    return (
        <div>
            <div>
                <h1>I am main page</h1>
                <Link to="/about">About</Link>
            </div>

            <div>
                <h2>Add New Item</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="name" placeholder="Name" value={FormData.name} onChange={handleChange} required />
                    <input type="text" name="description" placeholder="Description" value={FormData.description} onChange={handleChange} required />
                    <input type="text" name="price" placeholder="Price" value={FormData.price} onChange={handleChange} required />
                    <button type="submit">Add</button>
                </form>
            </div>

            <div>
                <h2>Data from API:</h2>
                {data.map(item => (
                    <div key={item.id}>
                        <p>Name: {item.name}</p>
                        <p>Description: {item.description}</p>
                        <p>Price: {item.price}</p>
                        <hr />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Main;
