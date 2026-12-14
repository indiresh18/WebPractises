
import { useState } from "react";
import "./App.css";

function Login() {

    const [pass1,setpass1]=useState("");
    const [pass2,setpass2]=useState("");
    const [name,setname]=useState("");

    function namee(event){
        setname(event.target.value);
    }
    function setter1(event){
        setpass1(event.target.value);
    }
    function setter2(event){
        setpass2(event.target.value);    
    }

    function check(){
        if(!name||!pass1||!pass2){
            alert("please fill all fields!!! ");
            return ;
        }
        if(pass1===pass2){
            alert("Login Successfull");
        }
        else{
            alert("Password Doesn't Match");
        }
    }
    return (
        <>
            <div className="Box">

                <center>
                    <h1>LOGIN PAGE</h1>
                </center>

                <div className="Name">
                    <h3>NAME</h3>
                    <input type="text" placeholder="Enter your name" onChange={namee} />

                    <h3>PASSWORD</h3>
                    <input type="password" placeholder="Enter your password" onChange={setter1} />

                    <h3>RE-ENTER PASSWORD</h3>
                    <input type="password" placeholder="Re-enter your password" onChange={setter2} />

                    <div className="btn">
                        <button onClick={check}>LOGIN</button>
                    </div>

                </div>

            </div>
        </>
    );
}

export default Login;
