import trash from "./assets/trash.png";
import { useState, useEffect, useRef } from "react";

function ToDo() {

    const present = useRef(false);
    const [dark, setDark] = useState(true);

    useEffect(() => {
        document.body.classList.toggle("dark", dark);
        document.body.classList.toggle("light", !dark);

        return () => {
            document.body.classList.remove("dark", "light");
        };
    }, [dark]);

    const btnAjouter = () => {

        let ouAjou = document.getElementById("ouAjou");

        const valeur1 = document.getElementById("input_valeur");
        const valeur = valeur1.value;

        valeur1.value = "";

        if (valeur === "" && present.current === false) {

            present.current = true;

            let nouveau2 = document.createElement("p");

            nouveau2.textContent =
                "Veuillez écrire quelque chose dans le box !";

            ouAjou.appendChild(nouveau2);
            nouveau2.classList.add("Nouveau2");

            setTimeout(() => {
                nouveau2.remove();
                present.current = false;
            }, 5000);

        } else if (valeur !== "") {

            let ligne = document.createElement("div");

            ligne.classList.add("ligne");

            let nouveau = document.createElement("p");
            nouveau.textContent = valeur;
            nouveau.classList.add("nouveau");

            let btnNouveau = document.createElement("img");

            btnNouveau.src = trash;
            btnNouveau.style.width = "20px";
            btnNouveau.style.height = "25px";
            btnNouveau.alt = "Supprimer";
            btnNouveau.classList.add("btnNouveau");

            ligne.appendChild(nouveau);
            ligne.appendChild(btnNouveau);

            ouAjou.appendChild(ligne);

            btnNouveau.onclick = () => {
                ligne.remove();
            };
        }
    };

    return (

        <div>

            <button
                className="themeToggle"
                onClick={() => setDark(!dark)}
            >
                {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>

            <h1 className="titreOri">
                To-Do <span className="titre">LIST</span>
            </h1>

            <input
                type="text"
                placeholder="Ajouter une nouvelle tâche"
                id="input_valeur"
            />

            <button
                onClick={btnAjouter}
                className="btnAjouter"
            >
                Ajouter
            </button>

            <div id="ouAjou"></div>

        </div>

    );
}

export default ToDo;