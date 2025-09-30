import React from "react";
import "./AboutHero.css"

function AboutHero({ items }) {

    return (
        <div className="AboutHero">
            {items.map(item =>
            (
                <div key={item.id}>

                    <div className="AboutHeroImage" style={{ backgroundImage: `url(${item.background_image})` }}>
                        <div className="AboutHero-content">
                            <div className="Empty">

                            </div>
                            <div className="AboutHero-desc">
                                <div className = "desc">{item.desc}</div>
                            </div>
                        </div>
                    </div>


                </div>
            ))}

        </div>
    )

}

export default AboutHero



