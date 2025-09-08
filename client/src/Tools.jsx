// importing tools

import Embed from "@editorjs/embed";
import List from "@editorjs/list";
import Image from "@editorjs/image";
import Quote from "@editorjs/quote";
import InlineCode from "@editorjs/inline-code";
import Header from "@editorjs/header";
import Marker from "@editorjs/marker"



const uploadImageByFile = (e) => {
    // upload image from aws at 2:20
}


const uploadImageByUrl = (e) => {
    let link = new Promise((resolve, reject) =>{
        try {
            resolve(e)
        } catch (err) {
            reject(err)
        }
    })

    return link.then(url => {
        return {
            success: 1,
            file: { url }
        }
    })
}

export const tools = { 
    embed: Embed,
    list: {
        class: List,
        inlineToolbar: true
    },
    image: {
        class: Image,
        config: {
            uploader: {
                uploadByUrl: uploadImageByUrl ,
                uploadByFile: uploadImageByFile,
            }
        }
    },
    header: {
        class: Header,
        inlineToolbar: true,
        config: {
             placeholder: "Type Heading....",
             levels: [1, 2, 3],
             defaultLevel: 2
        }
    },
    quote: {
        class: Quote,
        inlineToolbar: true
    },
    marker: Marker,
    inlineCode: InlineCode
}