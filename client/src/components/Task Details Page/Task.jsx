import axios from "axios";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare, faTrash, faSearch, faRightFromBracket, faCheckSquare, faThLarge, faBars } from '@fortawesome/free-solid-svg-icons';

function Task() {
    const [Details, setDetails] = useState([]);

    const dataFetching = async () => {
        try {
            const response = await axios.get("http://localhost:2004/taskDetails");
            setDetails(response.data);
            console.log(response.data);
        }
        catch (Error) {
            console.log("Data Not Get", Error);
        }
    };

    useEffect(() => {
        dataFetching();
    }, []);

    const deleteData = async (data) => {
        if (window.confirm('Are You Sure You Want To Delete This Item ?')) {
            await axios.delete(`http://localhost:2004/taskDetails/${data}`)
            dataFetching();
        }
        else {
            console.log("Deletation Cancelled");
        }
    }

    return (
        <>
            <div className="flex-full-dashboard">
                <div className="conatiner-left-flex">
                    <Link to={"/Home"}><button><FontAwesomeIcon icon={faThLarge} /> Dashboard</button></Link>
                    <Link to={"/Task"}><button><FontAwesomeIcon icon={faCheckSquare} className="icon-style" /> Task</button></Link>
                    <Link to={"/"}><button><FontAwesomeIcon icon={faRightFromBracket} />  Log Out</button></Link>
                </div>

                <div className="container-right-flex">
                    <div className="container-navbar-button">
                        <button><FontAwesomeIcon icon={faBars} /></button>
                    </div>
                    <div className="dashboard-details-container">
                        <h1>Tasks</h1>
                        <h3>Manage And Track All Your Task</h3>
                        <div className="search-bar">
                            <FontAwesomeIcon icon={faSearch} className="search-icon" />
                            <input type="text" placeholder="Search tasks..." />
                        </div>
                        <div className="d-card-flex">
                            <div className="d-card-list active">
                                <h1>All</h1><h1>0</h1>
                            </div>
                            <div className="d-card-list">
                                <h1>Pending</h1><h1>0</h1>
                            </div>
                            <div className="d-card-list">
                                <h1>Completed</h1><h1>0</h1>
                            </div>
                        </div>
                    </div>

                    <div className="tabel-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Status</th>
                                    <th>Title</th>
                                    <th>Description</th>
                                    <th>Priority</th>
                                    <th>Created</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Details.map((value, index) => (
                                    <tr key={index}>
                                        <td><input type="checkbox" name="" id="" /></td>
                                        <td>{value.title}</td>
                                        <td>{value.description}</td>
                                        <td>{value.priority}</td>
                                        <td>{value.createdAt}</td>
                                        <td >
                                            <Link to={`/Edit/${value._id}`}>
                                                <button className="edit-button"><FontAwesomeIcon icon={faPenToSquare} /></button>
                                            </Link>
                                            <button className="delete-button" onClick={() => {
                                                deleteData(value._id)
                                            }}><FontAwesomeIcon icon={faTrash} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Task;
