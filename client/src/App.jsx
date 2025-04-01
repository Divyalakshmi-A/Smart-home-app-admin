import { useState } from 'react';
import './App.css'
import {Document, Page, pdfjs} from 'react-pdf';

function App() {

  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'dist/build/pdf.worker.min.mjs',
    import.meta.url,
  ).toString();

  const [displayPdf, setDisplayPdf] = useState(false);

  const getErrorMessage = (e) => {
    console.log(e);
  }

  const renderPdfFile = () => {
    setDisplayPdf(!displayPdf);
    console.log(displayPdf);
  }

  return (
    <div className="App">
      <h1>Hello World</h1>
      <button onClick={renderPdfFile}>Render PDF</button>
      <dialog open={displayPdf} content='Hello'>
          <Document
            className='pdfViewer'
            file={"C:/Users/91915/Downloads/Instructions for PDF downloading.pdf"}
            onError={(e) => getErrorMessage(e)}
          >
          <Page>
          </Page>
        </Document>
        </dialog>
    </div>
  )
}

export default App
