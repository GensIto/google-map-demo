import {
  AdvancedMarker,
  APIProvider,
  Map,
  Pin,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import { useState, useEffect } from "react";

type LatLng = { lat?: number; lng?: number } | undefined;

// https://visgl.github.io/react-google-maps/docs/api-reference
function PolylineComponent() {
  const map = useMap();
  const mapsLibrary = useMapsLibrary("maps");
  const [startLatLng, setStartLatLng] = useState<LatLng>();
  const [endLatLng, setEndLatLng] = useState<LatLng>();

  useEffect(() => {
    if (!map || !mapsLibrary || !startLatLng || !endLatLng) return;

    const newPolyline = new mapsLibrary.Polyline({
      path: [
        { lat: startLatLng.lat ?? 0, lng: startLatLng.lng ?? 0 },
        { lat: endLatLng.lat ?? 0, lng: endLatLng.lng ?? 0 },
      ],
      geodesic: true,
      strokeColor: "#FF0000",
      strokeOpacity: 1.0,
      strokeWeight: 2,
    });

    newPolyline.setMap(map);

    return () => {
      newPolyline.setMap(null);
    };
  }, [map, mapsLibrary, startLatLng, endLatLng]);

  return (
    <>
      <AdvancedMarker
        position={{ lat: startLatLng?.lat ?? 0, lng: startLatLng?.lng ?? 0 }}
        onDrag={(e) => {
          setStartLatLng({
            lat: e.latLng?.lat(),
            lng: e.latLng?.lng(),
          });
        }}
      >
        <Pin
          background={"#0f9d58"}
          borderColor={"#006425"}
          glyphColor={"#60d98f"}
        />
      </AdvancedMarker>
      <AdvancedMarker
        position={{ lat: endLatLng?.lat ?? 0, lng: endLatLng?.lng ?? 0 }}
        onDrag={(e) => {
          setEndLatLng({
            lat: e.latLng?.lat(),
            lng: e.latLng?.lng(),
          });
        }}
      >
        <Pin
          background={"#0f9d58"}
          borderColor={"#006425"}
          glyphColor={"#60d98f"}
        />
      </AdvancedMarker>
    </>
  );
}

function App() {
  return (
    <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
      <Map
        style={{ width: "100vw", height: "100vh" }}
        defaultCenter={{ lat: 22.54992, lng: 0 }}
        defaultZoom={3}
        gestureHandling='greedy'
        disableDefaultUI
        mapId={import.meta.env.VITE_GOOGLE_MAP_ID}
      >
        <PolylineComponent />
      </Map>
    </APIProvider>
  );
}

export default App;
