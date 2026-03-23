import {useState} from "react"

interface FeedbackData{
    name: string,
    studID:string,
    bookTitle:string,
    author:string,
    reason:string
}


function BookRequest(){

    const [name,setName] = useState<string>("");
    const [studID, setStudId] = useState<string>("");
    const [bookTitle,setBookTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [reason, setReason] = useState<string>("");


    const [submittedList, setSubmittedList] = useState<FeedbackData[]>([]);

     const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    
    setSubmittedList((prev) => [...prev, { name,studID,bookTitle,author,reason}]);

    setName("");
    setStudId("");
    setBookTitle("");
    setAuthor("");
    setReason("");
    
  }
  

        return(
            <>
            <br/>
            <h1>Controlled Form</h1>
            <br/>
            <form onSubmit={handleSubmit} 
            style={{display:"flex", flexDirection:"column",gap:"10px",maxWidth:"500px"}}>
                
            
            <label>Student Name:</label>
            <input
            type="text"
            value = {name}
            onChange= {(e) => setName(e.target.value)}
            placeholder= "EnterName"
            />
             <br/>
            <label>Student ID:</label>
            <input
            type="text"
            value = {studID}
            onChange= {(e) => setStudId(e.target.value)}
            placeholder= "EnterStudentID"
            />
             <br/>
            <label>Book Title:</label>
            <input
            type="text"
            value = {bookTitle}
            onChange= {(e) => setBookTitle(e.target.value)}
            placeholder= "EnterBookTitle"
            />
             <br/>
            <label>Author:</label>
            <input
            type="text"
            value = {author}
            onChange= {(e) => setAuthor(e.target.value)}
            placeholder= "EnterAuthor"
            />
             <br/>
            <label>Reason:</label>
            <input
            type="text"
            value = {reason}
            onChange= {(e) => setReason(e.target.value)}
            placeholder= "EnterReason"
            />
             <br/>
            <button type="submit">Submit</button>

            </form>
            <br/>
        {submittedList.map((data, index) => (
        <div key={index}>
          <h3>Submission #{index + 1}</h3>
          <p>Student Name: {data.name}</p>
          <p>Student ID: {data.studID}</p>
          <p>Book Title: {data.bookTitle}</p>
          <p>Author: {data.author}</p>
          <p>Reason: {data.reason}</p>
         
          <hr/>
        </div>
      ))}
            </>
        );
}

export default BookRequest;

