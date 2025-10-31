import {useState} from 'react'


import React from 'react'

export const Regfrm = () => {

  
    const [user,setUser]=useState({

    name:"hariharan",
    age:20,
    gender:"Male",
    isMarried:true,
    country:"india",
    bio:"Write something about yourself",
})


function changeHandler(e){
    const name=e.target.name;
    const value=e.target.type==="checkbox"? e.target.checked: e.target.value;
    setUser({...user,[name]:value})

}
  return (
  <>

<table>
    <tbody>
        <tr>
            <td>Name</td>
            <td>{user.name}</td>
        </tr>
        <tr>
            <td>Age</td>
            <td>{user.age}</td>
        </tr>
        <tr>
            <td>Gender</td>
            <td>{user.gender}</td>
        </tr>
        <tr>
            <td>Martial status</td>
            <td>{user.isMarried?"Married": "Not Married"}</td>
        </tr>
        <tr>
            <td>Country</td>
            <td>{user.country}</td>
        </tr>
    </tbody>
</table>

<form >
    <input type="text" placeholder='fullname' value={user.name} name='name' onChange={changeHandler}/>
    <input type="number" placeholder='Age' value={user.age} name='age' onChange={changeHandler}/>
    <div className="gender">
        <label htmlFor="male"><input type="radio" name='gender' id='male' checked={user.gender=="Male"} value={user.gender} onChange={changeHandler}/>Male</label>
         <label htmlFor="female"><input type="radio" name='gender' id='female' checked={user.gender=="Female"} onChange={changeHandler}/>Female</label>
    </div>
    <label htmlFor="isMarried"><input type="radio" name='isMarried' checked={user.isMarried} onChange={changeHandler}/>isMarried</label>
    <div className='select-div'>
 <label htmlFor="country">Select Country</label>
 <select name="country" id="country" value={user.country} onChange={changeHandler}>
    <option value="India">India</option>
    <option value="USA">USA</option>
    <option value="UK">UK</option>
 </select>
 </div>
 <textarea name="bio" id="bio" cols="30" rows="5" value={user.bio} onChange={changeHandler}placeholder='Write about you '></textarea>
       
</form>


  </>
  )
}
