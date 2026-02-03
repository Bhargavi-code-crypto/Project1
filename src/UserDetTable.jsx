import { useState, useEffect } from "react";
import usersData from "./users.json";


const UserTable = () =>{
    const [userDet, setuserDet] = useState(usersData);
    return (
        <div>
            <h2>Users Table</h2>
            <table border = '1' cellPadding={'5'}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th colspan='2'>Address</th>
                        <th>Phone Number</th>
                        <th>Company Name</th>

                    </tr>
                    <tr>
                        <th></th>
                        <th></th>
                        <th>City</th>
                        <th>Zipcode</th>
                        <th></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {usersData.map(user =>(
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.address.city}</td>
                            <td>{user.address.zipcode}</td>
                            <td>{user.phone}</td>
                            <td>{user.company.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default UserTable;