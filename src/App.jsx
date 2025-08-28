import React, {useEffect, useState} from 'react';
import Posts from "./components/posts.jsx";
import Pagination from "./components/pagination.jsx";

const App = () => {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [postsPerPage] = useState(10);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(false);
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/posts")
                const data = await res.json()
                setPosts(data)
            } catch (err) {
                console.log(err)
            } finally {
                setLoading(false);
            }

        }
        fetchData()
    }, [])
    const indexOfLastPost = page * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

    // Change page
    const paginate = pageNumber => setPage(pageNumber);

    return (
        <div className='container mt-5'>
            <h1 className='text-primary mb-3'>My Blog</h1>
            <Posts posts={currentPosts} loading={loading}/>
            <Pagination
                postsPerPage={postsPerPage}
                totalPosts={posts.length}
                paginate={paginate}
            />
        </div>
    );
};

export default App;