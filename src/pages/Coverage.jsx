import Button from "../components/shared/Button";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";

const Coverage = () => {
  const [data, setData] = useState([]);
  const mapRef = useRef(null)

  useEffect(() => {
    fetch("/data/warehouses.json")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  const handleSearch = (e) => {
  e.preventDefault();
  const loc = e.target.location.value;

  const dis = data.find((c) =>
    c.district.toLowerCase().includes(loc.toLowerCase())
  );
  if (!dis) {
    console.log("❌ No district found");
  } else {
    const coord = [dis.latitude, dis.longitude];
    console.log("✅ Found:", coord);
    mapRef.current.flyTo(coord,14)
  }
 
};

  return (
    <div className="bg-white rounded-2xl p-8 ">
      <div className="space-y-6">
        <h1 className="font-bold text-5xl text-secondary">
          We are available in 64 districts
        </h1>
        <form onSubmit={handleSearch} className="flex items-center  ">
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              name="location"
              className="grow"
              placeholder="Search District"
            />
            <kbd className="kbd kbd-sm">⌘</kbd>
            <kbd className="kbd kbd-sm">K</kbd>
          </label>

          <Button className={"p-2 ml-2 rounded-sm"} value={"Search"}></Button>
        </form>
      </div>
      <div >
        <h1 className="font-bold text-3xl text-secondary">
          We deliver almost all over Bangladesh
        </h1>
        {/* map */}
        <div>
          <MapContainer
            center={[23.685, 90.3563]}
            zoom={8}
            scrollWheelZoom={false}
            className="cover h-[500px] mt-10"
            ref={mapRef}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {data.map((d) => (
              <Marker position={[d.latitude, d.longitude]}>
                <Popup>
                  <strong>{d.district}</strong> <br />
                  <i>Service Area</i> : {d.covered_area.join(" , ")}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default Coverage;
