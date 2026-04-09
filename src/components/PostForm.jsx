export default function PostForm ({formData, handleFormData, handleFormSubmit}){

    return (

        <div className='form-container'>
            <h2>Crea un nuovo post</h2>
            <form action="#" onSubmit={(e) => handleFormSubmit(e)}>
            <div className='row gy-4'>

                <div className='col-12'>
                <div className='row'>

                    <div className='col'>
                    <input type="text" className="form-control" placeholder="Autore" aria-label="Autore" name='author' value={formData.author} onChange={(e)=> handleFormData(e)}/>
                    </div>
                    <div className='col'>
                    <input type="text" className="form-control" placeholder="Titolo del post" aria-label="Titolo del post" name='title' value={formData.title} onChange={(e)=> handleFormData(e)}/>
                    </div>

                </div>
                </div>

                <div className='col-12'>
                <div className='row'>
                    <div className='col'>

                    <textarea className="form-control" id="exampleFormControlTextarea1" rows="3" placeholder="Body del post" name='body' value={formData.body} onChange={(e)=> handleFormData(e)}></textarea>

                    </div>
                </div>
                </div>

                <div className='col-12'>
                <div className='row'>
                    <div className='col'>
                    <div className='form-check'>
                        
                        <input className="form-check-input" type="checkbox" id="gridCheck1" name='public' checked={formData.public} onChange={(e)=> handleFormData(e)}/>
                        <label className="form-check-label ms-2" htmlFor="gridCheck1">Post publico</label>

                    </div>
                    </div>
                </div>
                </div>


                <button type="submit" className="btn btn-success">Success</button>

            </div>
            </form>
        </div>
        
    )

}