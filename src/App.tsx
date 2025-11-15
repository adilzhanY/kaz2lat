import { useState } from 'react'

function App() {
  const [cyrillicText, setCyrillicText] = useState('')

  // Cyrillic to Latin mapping for Kazakh
  const translationMap: { [key: string]: string } = {
    'А': 'A', 'а': 'a',
    'Ә': 'Ә', 'ә': 'ә',
    'Б': 'B', 'б': 'b',
    'В': 'V', 'в': 'v',
    'Г': 'G', 'г': 'g',
    'Ғ': 'Ğ', 'ғ': 'ğ',
    'Д': 'D', 'д': 'd',
    'Е': 'E', 'е': 'e',
    'Ё': 'Yo', 'ё': 'yo',
    'Ж': 'J', 'ж': 'j',
    'З': 'Z', 'з': 'z',
    'И': 'Ì', 'и': 'ì',
    'І': 'І', 'і': 'і',
    'Й': 'Y', 'й': 'y',
    'К': 'K', 'к': 'k',
    'Қ': 'Q', 'қ': 'q',
    'Л': 'L', 'л': 'l',
    'М': 'M', 'м': 'm',
    'Н': 'N', 'н': 'n',
    'Ң': 'Ŋ', 'ң': 'ŋ',
    'О': 'O', 'о': 'o',
    'Ө': 'Ö', 'ө': 'ö',
    'П': 'P', 'п': 'p',
    'Р': 'R', 'р': 'r',
    'С': 'S', 'с': 's',
    'Т': 'T', 'т': 't',
    'У': 'U', 'у': 'u',
    'Ұ': 'Ū', 'ұ': 'ū',
    'Ү': 'Ü', 'ү': 'ü',
    'Ф': 'F', 'ф': 'f',
    'Х': 'H', 'х': 'h',
    'Һ': 'H', 'һ': 'h',
    'Ц': 'C', 'ц': 'c',
    'Ч': 'Ç', 'ч': 'ç',
    'Ш': 'Ş', 'ш': 'ş',
    'Щ': 'Şh', 'щ': 'şh',
    'Ъ': '"', 'ъ': '"',
    'Ы': 'İ', 'ы': 'ı',
    'Ь': '\'', 'ь': '\'',
    'Э': 'È', 'э': 'è',
    'Ю': 'Yu', 'ю': 'yu',
    'Я': 'Ya', 'я': 'ya',
  }

  const translateText = (text: string): string => {
    let result = ''
    for (const char of text) {
      // Check if character is in translation map
      if (translationMap[char]) {
        result += translationMap[char]
      } else {
        // Keep the character as is (including Latin І/і and foreign letters like W/w)
        result += char
      }
    }
    return result
  }

  const latinText = translateText(cyrillicText)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-8">
      <h1 className="text-center text-white mb-8 text-4xl font-bold">
        Kazakh Cyrillic to Latin Translator
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        <div className="flex flex-col bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-white">Cyrillic</h2>
            <button
              onClick={() => copyToClipboard(cyrillicText)}
              disabled={!cyrillicText}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-indigo-600 text-white border border-indigo-600 hover:bg-indigo-700 hover:border-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:border-zinc-700"
            >
              Copy
            </button>
          </div>
          <textarea
            value={cyrillicText}
            onChange={(e) => setCyrillicText(e.target.value)}
            placeholder="Type in Cyrillic here..."
            className="w-full min-h-96 p-4 text-base bg-zinc-800 text-white border border-zinc-700 rounded-lg resize-y leading-relaxed focus:outline-none focus:border-indigo-600 placeholder:text-zinc-500"
          />
        </div>

        <div className="flex flex-col bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-white">Latin</h2>
            <button
              onClick={() => copyToClipboard(latinText)}
              disabled={!latinText}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-indigo-600 text-white border border-indigo-600 hover:bg-indigo-700 hover:border-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:border-zinc-700"
            >
              Copy
            </button>
          </div>
          <textarea
            value={latinText}
            readOnly
            placeholder="Latin translation will appear here..."
            className="w-full min-h-96 p-4 text-base bg-zinc-800/50 text-white border border-zinc-700 rounded-lg resize-y leading-relaxed focus:outline-none placeholder:text-zinc-500"
          />
        </div>
      </div>
    </div>
  )
}

export default App
