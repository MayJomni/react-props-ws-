import React from "react";
import { Card } from "react-bootstrap";
const JoueurCard = ({
  nationality = "Algérien",
  imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTztekeoiv_YouEtBkm9KOarOja__fu-htvwQ&s",
  name = "Youssef Belaili",
  age = 32,
  jerseyNumber = 11,
}) => {
  // console.log(props)
  return (
    <div>
      {" "}
      <Card style={{ width: "18rem" }}>
        <Card.Img variant="top" src={imageUrl} />
        <Card.Body>
          <Card.Title>{name}</Card.Title>

          {age}
          <hr />
          {nationality}
          <hr />
          {jerseyNumber}
        </Card.Body>
      </Card>
    </div>
  );
};

export default JoueurCard;