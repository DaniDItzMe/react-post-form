export default function Post ({formData}){

    return (
        <div className='postPreview'>
            <div className="card">
                <h5 className="card-header text-center">{formData.author}</h5>
                <div className="card-body">
                <h5 className="card-title text-center">{formData.title}</h5>
                <p className="card-text text-center">{formData.body}</p>
                </div>
            </div>
        </div>
    )

}