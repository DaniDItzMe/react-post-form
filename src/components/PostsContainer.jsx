import Post from "./Post"
export default function PostsContainer ({formData, posts}){

    return (

        <div className='container'>
            <h2 className='text-center'>Posts</h2>
            <div className='posts-container'>
            <div className='row g-3'>
                {
                posts.map(post => (
                    <div className='col-3' key={post.id}>
                        <Post formData={post}></Post>
                    </div>
                ))
                }
            </div>
            </div>
        </div>
        
    )

}