import PostForm from './PostForm';
import Post from './Post';
export default function FormPostPreviewContainer ({formData, handleFormData, handleFormSubmit}){

    return(

        <div className='container'>
        
            <div className='row g-5'>
                <div className='col'>
                <PostForm formData={formData} handleFormData={handleFormData} handleFormSubmit={handleFormSubmit}></PostForm>
                </div>
                <div className='col'>
                <h2 className='text-center'>Preview del post</h2>
                    <Post formData={formData}></Post>
                </div>
            </div>
        </div>
        
    )

}