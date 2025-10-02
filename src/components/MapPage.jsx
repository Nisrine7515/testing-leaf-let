import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import orangeLeaf from "../assets/images/orangeleaf.png";
import greenLeaf from "../assets/images/greenleaf.png";
import redLeaf from "../assets/images/redleaf.png";
import blueLeaf from "../assets/images/blueleaf.png";

export default function MapPage() {
  useEffect(() => {
    const map = L.map("map").setView([48.8566, 2.3522], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    // ✅ classe d’icône personnalisée
    const LeafIcon = L.Icon.extend({
      options: {
        iconSize: [38, 95],
        iconAnchor: [22, 94],
        popupAnchor: [-3, -76],
      },
    });

    // ✅ icônes depuis assets (imports)
    const orangeIcon = new LeafIcon({ iconUrl: orangeLeaf });
    const greenIcon = new LeafIcon({ iconUrl: greenLeaf });
    const redIcon = new LeafIcon({ iconUrl: redLeaf });
    const blueIcon = new LeafIcon({ iconUrl: blueLeaf });

    // ✅ fonction pour ajouter des marqueurs
    function addLeafMarker({ lat, lng, icon, title, subtitle, details, link }) {
      const marker = L.marker([lat, lng], { icon, riseOnHover: true }).addTo(
        map
      );

      marker.bindTooltip(
        `<strong>${title}</strong><br/><span>${subtitle}</span>`,
        { direction: "top", offset: [0, -10], sticky: true, opacity: 0.9 }
      );

      marker.bindPopup(
        `
          <div style="min-width:180px">
            <h3 style="margin:0 0 6px 0;font-size:14px">${title}</h3>
            <p style="margin:0 0 6px 0">${details}</p>
            ${
              link
                ? `<a href="${link}" target="_blank" rel="noopener noreferrer">En savoir plus</a>`
                : ""
            }
          </div>
        `,
        { maxWidth: 260 }
      );

      marker.on("mouseover", () => marker.openTooltip());
      marker.on("mouseout", () => marker.closeTooltip());
    }

    // ✅ marqueurs exemples
    addLeafMarker({
      lat: 48.8566,
      lng: 2.3522,
      icon: greenIcon,
      title: "Feuille verte",
      subtitle: "Centre de Paris",
      details: "Je suis une feuille verte. Clique pour plus d'infos.",
      link: "https://www.openstreetmap.org/#map=13/48.8566/2.3522",
    });

    addLeafMarker({
      lat: 48.85,
      lng: 2.34,
      icon: redIcon,
      title: "Feuille rouge",
      subtitle: "Sud-ouest de Paris",
      details: "Je suis une feuille rouge. Clique pour plus d'infos.",
      link: "https://www.openstreetmap.org/#map=15/48.8500/2.3400",
    });

    addLeafMarker({
      lat: 48.86,
      lng: 2.39,
      icon: orangeIcon,
      title: "Feuille orange",
      subtitle: "Nord-est",
      details: "Clique pour plus d'infos.",
      link: "https://www.openstreetmap.org/#map=15/48.8600/2.3900",
    });

    addLeafMarker({
      lat: 48.86,
      lng: 2.37,
      icon: blueIcon,
      title: "Feuille bleue",
      subtitle: "Est",
      details: "Clique pour plus d'infos.",
      link: "https://www.openstreetmap.org/#map=15/48.8600/2.3700",
    });

    return () => map.remove();
  }, []);

  return <div id="map" style={{ height: "100vh", width: "100%" }} />;
}
