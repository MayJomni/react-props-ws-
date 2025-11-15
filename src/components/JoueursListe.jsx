import React from "react";
import JoueurCard from "./JoueurCard";
import joueurs from "../joueurs";

const JoueursListe = () => {
//   console.log(joueurs);
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      {joueurs.map((joueur) => (
        <JoueurCard {...joueur} key={joueur.name} />
      ))}
    </div>
  );
};

export default JoueursListe;