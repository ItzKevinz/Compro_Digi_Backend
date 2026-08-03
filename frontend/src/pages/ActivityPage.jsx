import { useEffect, useState } from "react";
import axios from "axios";

import "../styles/ActivityPage.css";

import {
  FaSignInAlt,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheck,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";

function ActivityPage() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/activity");

      setActivities(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "login":
        return <FaSignInAlt />;
      case "create":
        return <FaPlus />;
      case "edit":
        return <FaEdit />;
      case "delete":
        return <FaTrash />;
      case "publish":
        return <FaCheck />;
      case "reject":
        return <FaTimes />;
      case "logout":
        return <FaSignOutAlt />;
      default:
        return <FaSignInAlt />;
    }
  };

  const getType = (action) => {
    switch (action) {
      case "Login":
        return "login";
      case "Create":
        return "create";
      case "Edit":
        return "edit";
      case "Delete":
        return "delete";
      case "Publish":
        return "publish";
      case "Reject":
        return "reject";
      case "Logout":
        return "logout";
      default:
        return "login";
    }
  };

  const groupedActivities = activities.reduce((groups, item) => {
    const date = new Date(item.created_at);

    const today = new Date();

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    let title;

    if (date.toDateString() === today.toDateString()) {
      title = "Hari Ini";
    } else if (date.toDateString() === yesterday.toDateString()) {
      title = "Kemarin";
    } else {
      title = date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }

    if (!groups[title]) {
      groups[title] = [];
    }

    groups[title].push(item);

    return groups;
  }, {});

  return (
    <div className="activity-page">
      <div className="page-title">
        <h2>Aktivitas</h2>
      </div>

      <div className="create-card">
        <div className="create-body">

    {Object.entries(groupedActivities).map(([dateTitle, items]) => (

        <div key={dateTitle} className="activity-group">

            <div className="activity-date-title">

                {dateTitle}

            </div>

            <div className="activity-timeline">

                {items.map((item) => {

                    const type = getType(item.action);

                    return (

                        <div className="activity-row" key={item.id}>

                            <div className="timeline-line"></div>

                            <div className={`activity-icon ${type}`}>
                                {getIcon(type)}
                            </div>

                            <div className="timeline-right">

                                <div className="activity-box">

                                    <div className="activity-header">

                                        <span className="activity-time">
                                            {new Date(item.created_at).toLocaleTimeString("id-ID",{
                                                hour:"2-digit",
                                                minute:"2-digit"
                                            })}
                                        </span>

                                        <span className="activity-separator">
                                            ●
                                        </span>

                                        <span className="activity-title">
                                            {item.action}
                                        </span>

                                    </div>

                                    <div className="activity-description">
                                        <strong>{item.nama_user}</strong> — {item.description}
                                    </div>

                                </div>

                            </div>

                        </div>

                    );

                })}

            </div>

        </div>

    ))}

</div>
      </div>
    </div>
  );
}

export default ActivityPage;
