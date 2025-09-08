import React, { createContext, useState } from 'react'
import { Navigate } from "react-router-dom"
import BlogEditor from '../components/BlogEditor';
import PublishForm from '../components/PublishForm';



const blogStructure = {
  title: '',
  banner: '',
  content: [],
  tags: [],
  des: '',
  author: { personal_info: { }}
}

export const EditorContext = createContext({ });


const EditorPage = () => {
    // let { userAuth: { access_token }} = useContext(UserCotext)
    const [ blog, setBlog ] = useState(blogStructure)
    const [ editorState, setEditorState ] = useState("editor"); // need change after this
    const [ textEditor, setTextEditor ] = useState({ isReady: false });


  return (
    <EditorContext.Provider value={{ blog, setBlog, editorState, setEditorState, textEditor, setTextEditor }}>
        {
          //  access_token === null ? <Navigate to ="/signin" /> : 
              editorState == "editor" ? <BlogEditor /> : <PublishForm />
        }
    </EditorContext.Provider>
  
  )
}

export default EditorPage