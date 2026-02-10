
import { Link } from "react-router"
import { useState, useEffect } from "react"

interface Post {
    id: number;
    title: string;
    body: string;
    userId: string;
}
 
export default function Dashboard()  {

    const [posts, setPosts] = useState<Post[]>([])

         
        useEffect(() => {

          async function fetchPosts() {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts')
            const data = await response.json()
            setPosts(data)
          }

          fetchPosts();

        }, [])


    return (
        <>
          <h2>Dashboard</h2>
     
        <Link to={"/"} className="text-blue-500">Take me home</Link>
        {posts.map((post) => (
            <li key={post.id} className="mb-2">
                {/* En dynamisk route som skickar information om det som användaren klickar på */}
                <Link to={`/dashboard/${post.id}`}>{post.title}</Link>
            </li>
        ))}

        </>
    )
}