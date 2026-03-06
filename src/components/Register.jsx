import axios from "axios";
import React, { useState, useEffect } from "react";
import { Form, FormGroup, Label, Input, Button, FormFeedback, CardFooter } from "reactstrap";
 export   const errorMessages = {
    firstname: "Firstname is required (min 3 chars)",
    lastname: "Lastname is required (min 3 chars)",
    email: "Email is invalid",
    password: "Password must be strong",
    terms: "You must accept the terms"
  };
export default function Register() {
  const initialState = {
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    terms: false
  };

  const [hataSayisi,setHataSayisi] = useState(0);

  const [id,setId] = useState("");
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState({
    firstname: false,
    lastname: false,
    email: false,
    password: false,
    terms: true
  });
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const valid =
      formData.firstname.trim().length >= 3 &&
      formData.lastname.trim().length >= 3 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/.test(formData.password) &&
      formData.terms === true;
    setIsValid(valid);
  }, [formData],[error]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
     const val = type === "checkbox" ? checked : value;

    setFormData({ ...formData, [name]: val });
    

    if (name === "firstname") setError({ ...error, firstname: val.trim().length < 3 });
    if (name === "lastname") setError({ ...error, lastname: val.trim().length < 3 });
    if (name === "email") setError({ ...error, email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) });
    if (name === "password") setError({ ...error, password: !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/.test(val) });
    if (name === "terms") setError({ ...error, terms: !val });
    
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    axios
        .post("https://reqres.in/api/users",formData)
        .then ((response)=>{
            setId(response.data.id);
            setFormData(initialState);
            console.log(response);
        })
        .catch((error)=>console.warn(error));
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label>Firstname</Label>
        <Input
          name="firstname"
          value={formData.firstname}
          onChange={handleChange}
          invalid={error.firstname}
          data-cy="firstname-input"
        />
        <FormFeedback data-cy="error-message">{errorMessages.firstname}</FormFeedback>
      </FormGroup>

      <FormGroup>
        <Label>Lastname</Label>
        <Input
          name="lastname"
          value={formData.lastname}
          onChange={handleChange}
          invalid={error.lastname}
          data-cy="lastname-input"
        />
        <FormFeedback data-cy="error-message">{errorMessages.lastname}</FormFeedback>
      </FormGroup>

      <FormGroup>
        <Label>Email</Label>
        <Input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          invalid={error.email}
          data-cy="email-input"
        />
        <FormFeedback data-cy="error-message">{errorMessages.email}</FormFeedback>
      </FormGroup>

      <FormGroup>
        <Label>Password</Label>
        <Input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          invalid={error.password}
          data-cy="password-input"
        />
        <FormFeedback data-cy="error-message">{errorMessages.password}</FormFeedback>
      </FormGroup>
      <FormGroup check>
        <Input
          name="terms"
          type="checkbox"
          onChange={handleChange}
          invalid={error.terms}
          value={formData.terms}
          data-cy="check-button"
          
        />
        {' '}
        <Label check>
            I accept the terms and conditions
        </Label>
      </FormGroup>

      <Button data-cy="submit-button" disabled={!isValid}>
        Submit
        
      </Button>
      <CardFooter>ID:{id}</CardFooter>
    </Form>
  );
}