import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from "react-router-dom";
import "./NavBar.css";
import { MdShoppingCart } from "react-icons/md";
import {Button as ButtonM} from "@mui/material"
import NavbarToggle from 'react-bootstrap/NavbarToggle'

function NavBar() {
  return (
    <Navbar className='navbar' >
      <Container fluid className='container'>

        <Navbar.Toggle aria-controls="navbarScroll" style={{backgroundColor:"blue"}}/>
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link as={Link} to={"/"}>Home</Nav.Link>
            <Nav.Link as={Link} to={"/Login"}>Login</Nav.Link>
            <Nav.Link  as={Link} to={"/Signup"} >Signup</Nav.Link>
            <Nav.Link as={Link} to={"/Product"}>Product</Nav.Link>
            {/* <Nav.Link as={Link} to={"/newProduct"}>newProduct</Nav.Link> */}


          </Nav>
          <Form className="d-flex">
            <ButtonM variant='contained' color='primary' onClick={ ()=>navigate( "/wishlist" ) }> <MdShoppingCart/> </ButtonM>
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>

   
  );
}

export default NavBar;
