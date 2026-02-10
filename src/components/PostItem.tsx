
import { Link, useParams } from "react-router"
import { useState, useEffect} from "react"


interface Post {
    id: number;
    title: string;
    body: string;
    userId: string;
}

export default function PostItem()  {

    const [post, setPost] = useState<Post | null>(null)

    const params = useParams();
    const id = params.id;
    console.log(id);

         
        useEffect(() => {

          async function fetchPost() {
            const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            const data = await response.json()
            setPost(data)
          }

          fetchPost();

        }, [])


    return (
        <>
        <h2>Selected Post</h2>

        {post && (
        <div>
          <h2 className='text-xl font-bold'>{post.title}</h2>
          <p className='text-gray-600'>{post.body}</p>  
        </div>
        )}
     
        <Link to={"/"} className="text-blue-500">Take me home</Link>
     
        </>
    )
}