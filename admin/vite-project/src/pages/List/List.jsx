import React, { useState, useEffect } from 'react';
import './List.css';
import axios from "axios";
import { toast } from "react-toastify";

const List = ({url}) => {
   
    const [list, setList] = useState([]);

    const fetchList = async () => {
        try {
            const response = await axios.get(`${url}/api/food/list`);
            if (response.data.success) {
                setList(response.data.data);
            } else {
                toast.error("Error fetching list.");
            }
        } catch (error) {
            console.error("Failed to fetch food list:", error);
            toast.error("Network error. Could not fetch list.");
        }
    };

    // Make the removeFood function asynchronous to use await
    const removeFood = async (foodId) => {
        try {
            // Corrected URL path with a forward slash
            const response = await axios.post(`${url}/api/food/remove`, { id: foodId });
            if (response.data.success) {
                toast.success(response.data.message);
                await fetchList(); // Re-fetch the list after successful removal
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error("Failed to remove food:", error);
            toast.error("An error occurred during removal. Please try again.");
        }
    };

    useEffect(() => {
        fetchList();
    }, []);

    return (
        <div className='list add flex-col'>
            <p>All Foods List</p>
            <div className="list-table">
                <div className="list-table-format title">
                    <b>Image</b>
                    <b>Name</b>
                    <b>Category</b>
                    <b>Price</b>
                    <b>Action</b>
                </div>
                {list.map((item, index) => (
                    <div key={index} className='list-table-format'>
                        <img src={`${url}/images/` + item.image} alt="" />
                        <p>{item.name}</p>
                        <p>{item.category}</p>
                        <p>${item.price}</p>
                        <p onClick={() => removeFood(item._id)} className='cursor'>x</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default List;