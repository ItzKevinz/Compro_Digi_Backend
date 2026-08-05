import "../styles/Statcard.css";

console.log("STATCARD LOADED");

function StatCard({
  icon,
  title,
  value,
  color,
  onClick,
}) {

    return(

<div
    className="stat-card"
    onClick={onClick}
    style={{
        cursor: onClick ? "pointer" : "default",
    }}
>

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

export default StatCard;