import {useRef} from "react"

function EventFeedback(){
const usernameRef = useRef<HTMLInputElement>(null)
const emailRef = useRef<HTMLInputElement>(null)
const feedbackRef = useRef<HTMLInputElement>(null)

const handleSubmit = (e: React.FormEvent)=>{
  e.preventDefault();

 if (usernameRef.current && emailRef.current && feedbackRef.current) {
     console.log("Username:", usernameRef.current.value);
    console.log("Email:",   emailRef.current.value);
    console.log("FeedBack:", feedbackRef.current.value);
      alert(`Check Console for Output!`);
    }
  }

  return(
    <>
    <br/>
    <h2>Uncontrolled Form</h2>
    <br/>
    <form onSubmit={handleSubmit}
    style={{display:"flex", flexDirection:"column",gap:"10px",maxWidth:"500px"}}>
    <input ref={usernameRef} placeholder="Name"/>
    <br/>
    <input ref={emailRef} placeholder="Course"/>
    <br/>
    <input ref={feedbackRef} placeholder="Feedback"/>
    <br/>
    <button>Login</button>
    </form>

    </>
  )
}
export default EventFeedback;