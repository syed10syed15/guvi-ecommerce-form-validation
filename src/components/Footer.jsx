import React from 'react'
import {Container,Row,Col} from 'react-bootstrap'

function Footer() {
  return (
    <footer>
      <Container>
        <Row>
          <Col className="text-centre p-2">
          Copyright @copy; guvi.in</Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
