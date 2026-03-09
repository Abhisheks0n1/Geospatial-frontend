import React, { useMemo, useEffect, useRef } from 'react';
import { ColumnLayer } from '@deck.gl/layers';
import { MapboxOverlay } from '@deck.gl/mapbox';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const MAP_STYLE = process.env.REACT_APP_MAP_STYLE || 'https://tiles.openfreemap.org/styles/liberty';

const INITIAL_VIEW = {
  longitude: -98,
  latitude: 39,
  zoom: 3,
  pitch: 45,
  bearing: 0,
};

function Map({ metrics, selectedState, selectedCity }) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const overlayRef = useRef(null);

  const layers = useMemo(() => [
    new ColumnLayer({
      id: 'population-bars',
      data: metrics,
      diskResolution: 20,
      radius: 4000,
      extruded: true,
      getPosition: d => [d.lng, d.lat],
      getFillColor: [220, 50, 180, 220],
      getElevation: d => Math.log10(d.value + 1) * 150,
      elevationScale: 1,
      opacity: 0.85,
      transitions: { elevation: 1200, opacity: 800 },
    }),
  ], [metrics]);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    const mapInstance = new maplibregl.Map({
      container: mapContainer.current,
      style: MAP_STYLE,
      center: [INITIAL_VIEW.longitude, INITIAL_VIEW.latitude],
      zoom: INITIAL_VIEW.zoom,
      pitch: INITIAL_VIEW.pitch,
      bearing: INITIAL_VIEW.bearing,
      attributionControl: true,
    });

    map.current = mapInstance;

    overlayRef.current = new MapboxOverlay({
      layers,
      interleaved: true,
    });

    mapInstance.on('load', () => {
      mapInstance.addControl(overlayRef.current);
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [layers]);

  useEffect(() => {
    const mapInstance = map.current;
    if (!mapInstance || !metrics.length) return;

    const lats = metrics.map(m => m.lat);
    const lngs = metrics.map(m => m.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    const centerLat = (minLat + maxLat) / 2;
    const centerLng = (minLng + maxLng) / 2;
    const zoom = selectedCity ? 10 : selectedState ? 6 : 4;

    mapInstance.flyTo({
      center: [centerLng, centerLat],
      zoom,
      pitch: 45,
      duration: 1800,
    });
  }, [metrics, selectedState, selectedCity]);

  return (
    <div
      ref={mapContainer}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    />
  );
}

export default Map;