
import { useState } from "react";
import { Button, Card, Form } from "react-bootstrap"



function Formhandling() {
  const [user, setuser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",

  })
  const [users, setusers] = useState([])
  function Handler(e) {
    const name = e.target.name;
    const value = e.target.value;
    setuser({ ...user, [name]: value })

  }
  function Sumbithandle(e) {
    e.preventDefault();
    if (user.firstname && user.lastname && user.email && user.password) {
      setusers([...users, user])

      setuser(
        {
          firstname: "",
          lastname: "",
          email: "",
          password: "",
        }
      )
    }
    else {
      alert(
        "please all filed fill"
      )
    }
  }

  return (
    <div className="h-screen w-full
        bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
        bg-[length:400%_400%] animate-gradient-x
        items-center justify-center">
      <Form onSubmit={Sumbithandle} className="w-1/4 mx-auto border border-amber-200 p-4 m-4  shadow-2xl
       bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
          bg-[length:400%_400%] animate-gradient-x
           max-w-md
          text-white space-y-4">
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>First Name</Form.Label>
          <Form.Control type="text" placeholder="first name "
            name="firstname" value={user.firstname}
            onChange={Handler} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
          <Form.Label>Last name</Form.Label>
          <Form.Control type="text" placeholder="last name"
            name="lastname" value={user.lastname}
            onChange={Handler} />
        </Form.Group> <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
          <Form.Label>email</Form.Label>
          <Form.Control type="email" placeholder="email" name="email" value={user.email}
            onChange={Handler} />
        </Form.Group> <Form.Group className="mb-3" controlId="exampleForm.ControlInput4">
          <Form.Label>password</Form.Label>
          <Form.Control type="password" placeholder="*****" name="password" value={user.password} onChange={Handler} />
        </Form.Group>
        <Button type="sumbit" variant="success" className="w-full py-2 text-blue-600 font-semibold rounded hover:bg-gray-200 transition"
        >sumbit</Button>


      </Form>
      {
        users.map((myuser) => {
          return (
            <Card style={{ width: '18rem' }}>
              <Card.Img variant="top" src="holder.js/100px180" />
              <Card.Body>
                <Card.Title>{myuser.firstname}</Card.Title>
                <Card.Text>
                  {myuser.lastname}
                </Card.Text>
                <Button variant="primary">{myuser.email}</Button>
              </Card.Body>
            </Card>
          )
        })
      }
    </div>
  )
}

export default Formhandling
