import {userState, useState} from 'react';
import '../App.css'
function FeedbackForm(){

    //setup state using useState
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        feedback:""
    });

    //handlechange function
    const handleChange = (e) => {
        const {name,value} =e.target
        setFormData ((prevFormData =>({
            ...prevFormData, [name]:value
        }))

        )
    }
//handler for submit

const handleSubmit = (e) =>{
    e.preventDefault();
    console.log("Form Submitted");
}
 return (
 <> 
  <div>
    <h1>Feedback Form</h1>
      <form>
        <label>
          Name: 
          <input type='text' name='name' 
          value={formData.name} onChange={handleChange}
          placeholder='Type your name here' required/>       
        </label>
        <br />
        <br />
         <label>
          Email: 
          <input type='email' name='email' 
          value={formData.email} onChange={handleChange}
          placeholder='Type your email here' required/>       
        </label>
        <br />
        <br />
         <label>
          Feedback: 
          <input type='textarea' name='feedback' 
          value={formData.feedback} onChange={handleChange}
          placeholder='Type your feedbackhere' required/>       
        </label>
        <br />
        <br /> 
        <button type='submit' className='submit-style'>Submit</button>
      </form>
      <h2> Preview: </h2>
      <p>Name: {formData.name} </p>
      <p>Email: {formData.email} </p>
      <p>Feedback: {formData.feedback} </p>
    </div></>)

    }



export default FeedbackForm;