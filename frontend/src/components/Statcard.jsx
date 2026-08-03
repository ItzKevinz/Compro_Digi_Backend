import "../styles/Statcard.css";

export default function StatCard({
    icon,
    title,
    value,
    color
}){

    return(

        <div className="stat-card">

            <div
                className="icon-box"
                style={{background:color}}
            >

                {icon}

            </div>

            <div>

                <h4>{title}</h4>

                <p>{value}</p>

            </div>

        </div>

    )

}