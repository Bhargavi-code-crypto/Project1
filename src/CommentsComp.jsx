import { useState, useEffect } from "react";
import commentsData from "./comments.json";


const CommentsTable = () =>{
    const [userDet, setuserDet] = useState(commentsData);
    return (
        <div>
            <h2>Comments Table</h2>
            <table border = '1' cellPadding={'5'}>
                <thead>
                    <tr>
                        <th>Post Id</th>
                        <th>Id</th>
                        <th>name</th>
                        <th>Email</th>
                        <th>Body</th>
                    </tr>
                </thead>
                <tbody>
                    {commentsData.map(user =>(
                        <tr>
                            <td>{user.postId}</td>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.body}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default CommentsTable;