import React, { useState } from "react";


const App = () => {

    const [UserName, setUserName] = useState('');
    const [Useremail, setUseremail] = useState('');
    const [Userpassword, setUserpassword] = useState('');
    const [errorHand, setErrorHand] = useState('');


    const Registration = (e)=>{
        e.preventDefault();
       
        if(!UserName || !Useremail || !Userpassword){
            setErrorHand("Kindly fill all fields")
        }else{
            setErrorHand("")

            alert("User Register!!")
            setUserName('')
            setUseremail('')
            setUserpassword('')
        }
        
    }

  return (
  <div className="container d-flex justify-content-center align-items-center min-vh-100">
    <div className="card shadow-lg p-4 rounded-4" style={{ width: "380px" }}>
      <h3 className="text-center mb-4 fw-bold">Register Form</h3>

      <form onSubmit={Registration}>
        <div className="mb-3">
          <label className="form-label">User Name</label>
          <input type="text" value = {UserName} onChange={(e)=> setUserName(e.target.value)} className="form-control" placeholder="Enter username"/>
        </div>

        <div className="mb-3">
          <label className="form-label">User Email</label>
          <input type="email" value = {Useremail} onChange={(e)=> setUseremail(e.target.value)}className="form-control" placeholder="Enter email"/>
        </div>

        <div className="mb-4">
          <label className="form-label">User Password</label>
          <input type="password" value = {Userpassword} onChange={(e)=> setUserpassword(e.target.value)} className="form-control" placeholder="Enter password"
          />
        </div>

        <button type="submit" className="btn btn-primary w-100 rounded-pill">
          Submit
        </button>
      </form>
      
      {errorHand && (
  <div className="alert alert-danger mt-3">
    {errorHand}
  </div>
)}

    </div>
  </div>
);

};

export default App;