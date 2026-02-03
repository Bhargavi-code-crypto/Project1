import { useState, useEffect } from "react";
import dataTable from "./data.json";


const DataComp = () =>{
    const [userDet, setuserDet] = useState(dataTable);
    return (
        <div>
            <h2>Data Table</h2>
            <table border = '1' cellPadding={'5'}>
                <thead>
                    <tr>
                        <th>User Id</th>
                        <th>Id</th>
                        <th>Title</th>
                        <th>Body</th>
                    </tr>
                </thead>
                <tbody>
                    {dataTable.map(user =>(
                        <tr>
                            <td>{user.userId}</td>
                            <td>{user.id}</td>
                            <td>{user.title}</td>
                            <td>{user.body}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default DataComp;