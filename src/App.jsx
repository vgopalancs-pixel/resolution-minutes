import React, { useState } from 'react'
import { saveAs } from 'file-saver'
import html2pdf from 'html2pdf.js'

export default function App() {
  const [trustName, setTrustName] = useState('')
  const [date, setDate] = useState('')
  const [place, setPlace] = useState('')
  const [chairperson, setChairperson] = useState('')
  const [agenda, setAgenda] = useState('')
  const [output, setOutput] = useState('')

  const generateDoc = () => {
    const content = `
      TRUST/COMPANY: ${trustName}
      DATE: ${date}
      PLACE: ${place}
      CHAIRPERSON: ${chairperson}

      AGENDA: ${agenda}

      RESOLVED THAT the agenda item '${agenda}' was discussed and approved.
    `
    setOutput(content)
  }

  const exportPDF = () => {
    html2pdf().from(output).save('resolution.pdf')
  }

  const exportWord = () => {
    const blob = new Blob([output], { type: 'application/msword' })
    saveAs(blob, 'resolution.docx')
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1>Resolution & Minutes Generator</h1>
      <input placeholder="Trust/Company Name" value={trustName} onChange={e => setTrustName(e.target.value)} /><br/>
      <input placeholder="Date" value={date} onChange={e => setDate(e.target.value)} /><br/>
      <input placeholder="Place" value={place} onChange={e => setPlace(e.target.value)} /><br/>
      <input placeholder="Chairperson" value={chairperson} onChange={e => setChairperson(e.target.value)} /><br/>
      <textarea placeholder="Agenda" value={agenda} onChange={e => setAgenda(e.target.value)} /><br/>
      <button onClick={generateDoc}>Generate</button>
      <button onClick={exportWord}>Export Word</button>
      <button onClick={exportPDF}>Export PDF</button>
      <pre>{output}</pre>
    </div>
  )
}
