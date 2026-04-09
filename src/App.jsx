import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css';
import "./index.css"
import PostsContainer from './components/PostsContainer';
import Header from './components/Header';
import FormPostPreviewContainer from './components/FormPostPreviewContainer';

function App() {
  
  const [formData, setFormData] = useState({
    author: "",
    title: "",
    body: "",
    public: false
  })

  const [posts, setPosts] = useState([])

  const handleFormData = (e)=>{

    setFormData(current =>{
      return {
        ...current,
        [e.target.name]: e.target.name == "public"? e.target.checked : e.target.value
      }
    })

  }

  const handleFormSubmit = (e)=>{

    e.preventDefault();

    if(formData.author == "" || formData.title == "" || formData.body == ""){
      return;
    }

    setPosts(current => {
      console.log(current);
      
      return [
        ...current,
        {
          id: current.length === 0 ? 1 : current[current.length - 1].id + 1,
          author: formData.author,
          title: formData.title,
          body: formData.body,
          public: formData.public
        }
      ]
    })

    setFormData(current => {
      return {
        author: "",
        title: "",
        body: "",
        public: false
      }
    })

  }

  return (
    <>
    <Header></Header>

    <main className=''>
      <FormPostPreviewContainer formData={formData} handleFormData={handleFormData} handleFormSubmit={handleFormSubmit}></FormPostPreviewContainer>

      <hr />

      <PostsContainer formData={formData} posts={posts}></PostsContainer>

    </main>
    </>
  )
}

export default App
