import React from 'react';

const Posts = ({loading,posts}) => {
    if (loading)  return <h1 className="text-center">Loading...</h1>;
    return (
        <ul className="list-group mb-5">
            {posts.map(post => (
                <li key={post.id} className="list-group-item">{post.title}</li>
            ))}
        </ul>
    );
};

export default Posts;