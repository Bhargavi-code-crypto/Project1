import React,{useEffect, useState} from "react";
import commentsTab from './comments.json';
import usersDataTab from './users.json';
import dataTab from './data.json';

const FinalTabComp = () =>{
    const [comments, setComments] = useState(commentsTab);
    const [userData, setUserData] = useState(usersDataTab);
    const [data, setData] = useState([]);

    useEffect(()=> {
        const dataObj = usersDataTab.flatMap(user => {
            console.log("logg");
        const userPosts = dataTab.filter(
                    post => post.userId === user.id ? post : '-'
                    
                );
            return userPosts.flatMap(post => {
                const postComments = commentsTab.filter(
                comment => comment.postId === post.id ? comment : '-'
                );
                console.log("Post comments",postComments)
                console.log("post",post);
                return postComments.map(comment => ({
                userName: user.name,
                title: post.title,
                body: comment.body
                }));
            });
    });

        console.log("data", dataObj );
        setData(dataObj)

    },[])
    return (
        <div>
            <table border={'1'} cellPadding={'5'}>
                <thead>
                    <tr>
                        <th>User Name</th>
                        <th>Post Title</th>
                        <th>Comments</th> 
                    </tr>
                    </thead>
                    <tbody>
                        {data.map(user =>
                            <tr>
                                <td>{user.userName}</td>
                                <td>{user.title}</td>
                                <td>{user.body}</td>
                                
                                </tr>
                        )}
                    </tbody>
            </table>
        </div>
    )
}
export default FinalTabComp