import { MapContainer, TileLayer, Marker, useMap, useMapEvents, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import SideBar from "./SideBar";
import L, {  icon, type LatLngExpression, type LatLngTuple} from "leaflet";
import { useEffect, useRef, useState } from "react";
import axios, { isAxiosError } from "axios";
import polyline from "@mapbox/polyline"

import type { OSRMResponse } from "@/types/osrmTypes";
import { Car, House } from "lucide-react";
import { renderToString } from "react-dom/server";



export default function Main() {
const marker = { geocode: [-12.986386635067705, -38.48429794084545] as LatLngTuple };
const [center, setCenter] = useState<LatLngTuple>([-12.990111634936051, -38.48912176712677]);
const pontoA: LatLngTuple = [-12.985427724794574, -38.51348453802022];
const pontoB: LatLngTuple = [-12.986386635067705, -38.48429794084545];
const [rota, setRota] = useState<LatLngTuple[]>([]);
const [carroPos, setCarroPos] = useState<LatLngTuple>([-12.985427724794574, -38.51348453802022]);

  async function fetchRota() {
    try{
    const url = `http://localhost:5000/route/v1/driving/${pontoA[1]},${pontoA[0]};${pontoB[1]},${pontoB[0]}?overview=full&geometries=polyline`;
    const response = await axios.get<OSRMResponse>(url);
    const geometry = response.data.routes[0].geometry;

    const decoded = polyline.decode(geometry);
    const coords = decoded.map(([lat, lng]) => [lat, lng]) as LatLngTuple[];

    setRota(coords);
    setCarroPos(coords[0])
    }catch(e){
      if(isAxiosError(e)){

        console.log(e);
      } 
    }
  }

useEffect(()=> {
  fetchRota();
}, [])



function MyComponent() {

    useMapEvents({
    click: (e) => {
      e.target.flyTo(marker.geocode)
    },
  })
  return null
}


const carIcon = L.divIcon({
  html: renderToString(
    <Car size={28} color="white" style={{ background: "#2563eb", borderRadius: "50%", padding: "6px" }} />
  ),
  className: "", // remove classes padrão do leaflet
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

const houseIcon = L.divIcon({
  html: renderToString(
    <House size={28} color="white" style={{ background: "#2563eb", borderRadius: "50%", padding: "6px" }} />
  ),
  className: "", // remove classes padrão do leaflet
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

useEffect(() => {
  if (rota.length === 0) return;
  let i = 0;
  const interval = setInterval(() => {
    setCarroPos(rota[i]);
    i++
    if(i >= rota.length) clearInterval(interval)
  }, 60);
return () => clearInterval(interval);
}, [rota])

  return (
    <>
    <div className="fixed inset-0">
      <MapContainer
        center={center}
        zoom={14.5}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={carroPos as LatLngTuple} icon={carIcon}></Marker>
        <Marker position={pontoB} icon={houseIcon}></Marker>
        <MyComponent/>
      <Polyline positions={rota} color="blue" weight={5} opacity={0.8} />
      </MapContainer>
    </div>
    <div>
      <div    className="
        fixed top-0 right-0
        h-full w-80
        bg-white shadow-lg border-l border-gray-200
        z-50
        flex flex-col
        p-4
      ">
        <div className="flex flex-col">
            
        </div>

    </div> 
    </div>
    </>
  );
}
