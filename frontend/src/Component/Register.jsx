import React from 'react'

function Register() {
  return (
    <div>

<p>WEL COME TO MY FORM</p>

  <form action=""method="" style={{height:'100%',width:'50%'}}></form>
  <legend>login HERE</legend>
  <label htmlFor="">firstname</label>
  <input type="text" name="fname" id="" /><br /><br />
  <label htmlFor="">lastname</label>
  <input type="text" name="lname" id="" /><br /><br />
  <label htmlFor="">password</label>
  <input type="password" name="password" id="" /><br /><br />
  <label htmlFor="">department</label>
  <input type="text" name="department" id="" /><br /><br />
  <input type="button" value="submit" />

<table border='1'cellpadding='10'cellspacing='16' text align='center' >
  <thead> <tr>
    <th>firstname</th>
    <th>lastname</th>
    <th>password</th>
    <th>department</th>
  </tr></thead>
  <tr>

  </tr>
</table></div>
  )
}

export default Register