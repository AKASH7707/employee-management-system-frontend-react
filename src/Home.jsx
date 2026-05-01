import axios from 'axios';
import React, { useEffect, useState } from 'react'



const Home = () => {

    const [inputVal, setInputVal] = useState("");
    const [employees, setEmployees] = useState([]);
    const [change, setChange] = useState([]);
    const [showEdit, setShowEdit] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        getData()
    }, [change])

    const addClick = async () => {
        try {
            if(inputVal == ""){
                alert("Enter name before updating")
            }else{
                let reqBody = {
                    name : inputVal
                }

                let apiResponse = await axios.post("http://localhost:3000/employees", reqBody);
                if(apiResponse.status === 201){
                    setChange(apiResponse);
                    alert("Changes updated");
                }else{
                    alert("Changes not updated to server");
                }
            }          
        } catch (error) {
            console.log(error);
            alert("Failed to update");
        }
    }

    const getData = async () => {
        try {
            let apiResponse = await axios.get("http://localhost:3000/employees");
            if(apiResponse.status === 200){
                setEmployees(apiResponse.data);
            }else{
                alert("Could not able to get response from API")
            }
            
        } catch (error) {
            console.log(error);
            alert("Something went wrong while fetching data")
        }
    }

    const onDelete = async (id) => {
        try {
            let apiResponse = await axios.delete(`http://localhost:3000/employees/${id}`);
            if(apiResponse.status === 200){
                alert("Successfully Deleted");
                setChange(apiResponse);
            }
        } catch (error) {
            console.log(error);
            alert("Something went wrong while deleting")
        }
    }

    const onEdit = async () => {
        let reqBody = {
            name : inputVal
        }
        let apiResponse = await axios.put(`http://localhost:3000/employees/${editId}`, reqBody);
        if(apiResponse.status === 200){
            setEditId(null);
            setInputVal("");
            setShowEdit(false);
            setChange(apiResponse);
        }
    }
  return (
    <section>
        <div className='d-flex justify-content-center p-5'>
            <div className='d-flex w-50 gap-5'>
                <input value={inputVal} className='form-control' type="text" onChange={(e)=>setInputVal(e.target.value)} />
                {
                    showEdit ? <button className='btn btn-warning' onClick={onEdit} >Edit</button> : <button className='btn btn-outline-success' onClick={addClick} >Add</button>
                }
            </div>
        </div>
        <div className='d-flex justify-content-center p-5'>
            <div className='w-50'>
                <table className='table table-info table-bordered text-center'>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Employee Name</th>
                            <th>Opions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            employees.length > 0 ? <>
                            {
                            employees.map((eachEmp) => (
                                <tr>
                                    <td>{eachEmp.id}</td>
                                    <td>{eachEmp.name}</td>
                                    <td className='d-flex justify-content-evenly'>
                                        <button className='btn btn-warning' onClick={() => {
                                            setInputVal(eachEmp.name);
                                            setShowEdit(true);
                                            setEditId(eachEmp.id);
                                        }}><i className="fa-solid fa-pen-to-square"></i></button>
                                        <button className='btn btn-danger' onClick={() => onDelete(eachEmp.id)}><i class="fa-solid fa-trash"></i></button>
                                    </td>
                                </tr>
                            ))
                            }
                            </> : <tr>
                                <td>-</td>
                                <td>Add Something</td>
                                <td>-</td>
                            </tr>
                        }
                    </tbody>
                </table>
            </div>
        </div>
    </section>
  )
}

export default Home