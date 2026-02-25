import React, { useState, useEffect } from 'react'

export const CharacterDossier = () => {

    const [name, setName] = useState("");
    const [status, setStatus] = useState("");
    const [image, setImage] = useState(null);
    const [isDead, setIsDead] = useState(false);

    const [characterId, setCharacterId] = useState(1);

    const getCharacter = async () => {

        let url = `https://rickandmortyapi.com/api/character/${characterId}`;

        const response = await fetch(url, {
            method: "GET"
        });

        const data = await response.json();

        setName(data.name);
        setStatus(data.status)
        setImage(data.image);
        setIsDead(data.status === "Dead");
    };

    useEffect(() => {
        getCharacter();
    }, []);

    const onChangeCharacterId = (event) => {
        setCharacterId(event.target.value);
    };

    const toggleStatus = () => {

        if (isDead) {
            setStatus("Alive");
            setIsDead(false);
        } else {
            setStatus("Dead");
            setIsDead(true);
        };
    };

    let characterCard = "card mx-auto mt-4";
    let characterImage = "card-img-top";

    if (isDead) {
        characterCard = "card mx-auto mt-4 dead-card";
        characterImage = "card-img-top dead-image";
    };

    return (
        <>
            <div className="container text-center mt-5">

                <input type="number"
                    onChange={onChangeCharacterId}
                    placeholder="Enter Character ID"
                    className="character-input w-25 mx-auto me-2" />

                <button className="btn btn-primary me-2" onClick={getCharacter}>
                    Search Character
                </button>

                <button className="btn btn-warning" onClick={toggleStatus}>
                    Change Status
                </button>

                <div className="row justify-content-center mt-4">
                    <div className="col-12 col-md-6 col-lg-4">

                        <div className={characterCard}>
                            <img src={image} alt={name} className={characterImage} />

                            <div className="card-body">
                                <h5 className="card-title">{name}</h5>
                                <p className="card-text">Status: {status}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}
