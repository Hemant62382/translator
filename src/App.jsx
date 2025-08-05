import axios from 'axios'
import React, { useState } from 'react'

const App = () => {

  const [selectlang, setSelectlang] = useState('hi')
  const [inputText, setInputText] = useState('')
  const [translatedText, setTranslatedText] = useState('')


  const traslate = async()=>{
    const options = {
  method: 'POST',
  url: 'https://google-translate113.p.rapidapi.com/api/v1/translator/json',
  headers: {
    'x-rapidapi-key': 'f01e93062amshc94d242121caef5p159819jsn3de5d8441f6f',
    'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    from: 'auto',
    to: `${selectlang}`,
    protected_paths: [
      'extra.last_comment.author'
    ],
    common_protected_paths: ['image'],
    json: {
      title: 'The Importance of Regular Exercise',
      author: 'John Doe',
      rate: 4.2999,
      extra: {
        image: 'hello.jpg',
        comment_counts: 10,
        last_comment: {
          author: 'not be translated',
          short_text: `${inputText}`
        }
      }
    }
  }
};
try {
	const response = await axios.request(options);
	console.log(response.data.trans.extra.last_comment.short_text);
  setTranslatedText(response.data.trans.extra.last_comment.short_text)
  setInputText('')
} catch (error) {
	console.error(error);
}

  }

  return (
    <div className='flex items-center justify-center min-h-screen' >
      <div className="flex flex-col p-5 items-center justify-center w-1/2 bg-amber-100 text-black rounded-xl gap-4 max-w-md">
        <h1 className='text-4xl font-bold'>Text Translator</h1>
        <input 
        value={inputText}
        onChange={(e)=>{
          e.preventDefault()
          setInputText(e.target.value)}}
         className='border border-gray-900 rounded w-full text-xl p-2 font-medium max-w-md ' type="text" />
        <div className="flex justify-between w-full max-w-md items-center">
        <h4>Translate to :</h4>
        <select
  className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  value={selectlang}
  onChange={(e)=>{
    e.preventDefault()
    setSelectlang(e.target.value)
    
    }}
>
  <option value="hi">Hindi</option>
  <option value="es">Spanish</option>
  <option value="fr">French</option>
  <option value="de">German</option>
  <option value="ja">Japanese</option>
  <option value="zh">Chinese</option>
</select>

        </div>
        <button onClick={traslate} className='bg-blue-800 max-w-md w-full text-white text-2xl font-bold py-2 border rounded'>Translate</button>
        <div className="mt-4 p-4 border border-gray-300 rounded bg-gray-50 min-h-[100px] w-full max-w-md">
          {translatedText}
        </div>
      </div>
    </div>
  )
}

export default App
