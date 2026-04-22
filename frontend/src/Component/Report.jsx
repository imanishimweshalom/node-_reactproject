import { useEffect, useState } from 'react'
import axios from 'axios'
import instance from '../api/axios'

function Report() {
  const [users, Setuser] = useState([]);

  const fetchUser = async () => {
    try {
      const response = await instance.get('/api/student');
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUser();
  },[]);

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>fname</th>
            <th>lname</th>
            <th>department</th>
            <th>password</th>
            <th>action</th>
          </tr>
        </thead>

        <tbody>
          {
          users.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.fname}</td>
              <td>{student.lname}</td>
              <td>{student.department}</td>
              <td>{student.password}</td>
            <td>

            </td>
            </tr>
          ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default Report;