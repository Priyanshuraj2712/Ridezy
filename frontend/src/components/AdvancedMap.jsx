import React, { useEffect, useRef, useState } from 'react';
import { GoogleMap, Marker, Polyline, useJsApiLoader } from '@react-google-maps/api';

const containerStyle = { width: '100%', height: '400px' };

export default function AdvancedMap({ driverLocation, destination, showRoute=true }) {
  const key = import.meta.env.VITE_GOOGLE_MAPS_KEY;
  const { isLoaded } = useJsApiLoader({ googleMapsApiKey: key, libraries: ['geometry','places'] });
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [path, setPath] = useState([]);

  useEffect(() => {
    if (!isLoaded) return;
    if (mapRef.current && driverLocation) {
      mapRef.current.panTo(driverLocation);
      if (showRoute && destination) fetchRoute(driverLocation, destination);
      if (markerRef.current) markerRef.current.setPosition(driverLocation);
    }
  }, [driverLocation, isLoaded]);

  async function fetchRoute(origin, dest) {
    try {
      const directionsService = new google.maps.DirectionsService();
      const result = await directionsService.route({ origin, destination: dest, travelMode: google.maps.TravelMode.DRIVING });
      const pts = result.routes[0].overview_path.map(p => ({ lat: p.lat(), lng: p.lng() }));
      setPath(pts);
    } catch (e) { console.error(e) }
  }

  if (!isLoaded) return <div className="p-4">Loading map...</div>;

  return (
    <GoogleMap mapContainerStyle={containerStyle} center={driverLocation || destination || {lat:28.4595,lng:77.0266}} zoom={14} onLoad={m => mapRef.current = m}>
      {driverLocation && <Marker position={driverLocation} onLoad={m => markerRef.current = m} />}
      {showRoute && path.length>0 && <Polyline path={path} options={{ strokeColor:'#0E6FFF', strokeWeight:5 }} />}
    </GoogleMap>
  )
}
