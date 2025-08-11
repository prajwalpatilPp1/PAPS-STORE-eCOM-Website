import { useState } from "react";

function Location() {
  const [location, setLocation] = useState("Deliver to Bengaluru");

  const fetchUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          // You can replace this with actual city using reverse geocoding
          setLocation(`Deliver to You`);
        },
        (error) => {
          setLocation("Location access denied");
        }
      );
    } else {
      setLocation("Location not supported");
    }
  };

  return (
    <div onClick={fetchUserLocation} style={styles.box }>
      📍 <span>{location}</span>
    </div>
  );
}

const styles = {
  box: {
    padding: "4px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    color: "blue"

  },
};

export default Location;
