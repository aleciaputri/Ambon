import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, LayersControl, ScaleControl, useMapEvents, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { AMBON_CENTER, AMBON_ZOOM } from '../data';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

function ClickHandler({ onClick }) {
  useMapEvents({
    click(e) {
      onClick(e);
    },
  });
  return null;
}

function ChangeMapView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom, { duration: 1.5 });
    }
  }, [center, zoom, map]);
  return null;
}

export default function MapView({
  center = AMBON_CENTER,
  zoom = AMBON_ZOOM,
  height = '500px',
  showLayers = true,
  showPopupOnClick = true,
  boundaryData = null,
  vegData2024 = null,
  vegData2025 = null,
  gainData = null,
  lossData = null,
  className = '',
  children,
}) {
  const [clickPos, setClickPos] = useState(null);

  const handleClick = (e) => {
    if (!showPopupOnClick) return;
    const { lat, lng } = e.latlng;
    // Determine vegetation status based on dummy logic
    const isVeg = Math.random() > 0.3;
    setClickPos({
      lat: lat.toFixed(6),
      lng: lng.toFixed(6),
      class: isVeg ? 'Vegetation' : 'Non-Vegetation',
      year: Math.random() > 0.5 ? '2024' : '2025',
      status: isVeg ? 'Active' : 'Cleared',
    });
  };

  const boundaryStyle = {
    color: '#166534',
    weight: 2.5,
    fillColor: '#22c55e',
    fillOpacity: 0.05,
    dashArray: '5, 5',
  };

  const vegStyle2024 = (feature) => ({
    color: '#22c55e',
    weight: 0.5,
    fillColor: '#22c55e',
    fillOpacity: 0.45,
  });

  const vegStyle2025 = (feature) => ({
    color: '#16a34a',
    weight: 0.5,
    fillColor: '#16a34a',
    fillOpacity: 0.45,
  });

  const gainStyle = {
    color: '#3b82f6',
    weight: 0.5,
    fillColor: '#3b82f6',
    fillOpacity: 0.5,
  };

  const lossStyle = {
    color: '#ef4444',
    weight: 0.5,
    fillColor: '#ef4444',
    fillOpacity: 0.5,
  };

  return (
    <div className={`rounded-2xl overflow-hidden shadow-lg ${className}`} style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
        attributionControl={true}
      >
        <ScaleControl position="bottomleft" />
        <ChangeMapView center={center} zoom={zoom} />

        {showLayers ? (
          <LayersControl position="topright">
            <LayersControl.BaseLayer checked name="OpenStreetMap">
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
              />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="Satellite">
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                attribution='&copy; Esri'
              />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="Topo Map">
              <TileLayer
                url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenTopoMap'
              />
            </LayersControl.BaseLayer>

            {boundaryData && (
              <LayersControl.Overlay checked name="Ambon Boundary">
                <GeoJSON data={boundaryData} style={boundaryStyle} />
              </LayersControl.Overlay>
            )}
            {vegData2024 && (
              <LayersControl.Overlay name="Vegetation 2024">
                <GeoJSON data={vegData2024} style={vegStyle2024} />
              </LayersControl.Overlay>
            )}
            {vegData2025 && (
              <LayersControl.Overlay name="Vegetation 2025">
                <GeoJSON data={vegData2025} style={vegStyle2025} />
              </LayersControl.Overlay>
            )}
            {gainData && (
              <LayersControl.Overlay name="Vegetation Gain">
                <GeoJSON data={gainData} style={gainStyle} />
              </LayersControl.Overlay>
            )}
            {lossData && (
              <LayersControl.Overlay name="Vegetation Loss">
                <GeoJSON data={lossData} style={lossStyle} />
              </LayersControl.Overlay>
            )}
          </LayersControl>
        ) : (
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          />
        )}

        {boundaryData && !showLayers && (
          <GeoJSON data={boundaryData} style={boundaryStyle} />
        )}

        <ClickHandler onClick={handleClick} />

        {clickPos && (
          <Popup
            position={[parseFloat(clickPos.lat), parseFloat(clickPos.lng)]}
            onClose={() => setClickPos(null)}
          >
            <div className="map-popup-content">
              <h3>📍 Location Info</h3>
              <div className="popup-row">
                <span className="popup-label">Latitude</span>
                <span className="popup-value">{clickPos.lat}</span>
              </div>
              <div className="popup-row">
                <span className="popup-label">Longitude</span>
                <span className="popup-value">{clickPos.lng}</span>
              </div>
              <div className="popup-row">
                <span className="popup-label">Class</span>
                <span className="popup-value" style={{ color: clickPos.class === 'Vegetation' ? '#16a34a' : '#ef4444' }}>
                  {clickPos.class}
                </span>
              </div>
              <div className="popup-row">
                <span className="popup-label">Year</span>
                <span className="popup-value">{clickPos.year}</span>
              </div>
              <div className="popup-row">
                <span className="popup-label">Status</span>
                <span className="popup-value">{clickPos.status}</span>
              </div>
            </div>
          </Popup>
        )}

        {children}
      </MapContainer>
    </div>
  );
}
