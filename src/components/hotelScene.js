import { hotelFacilities, photos, rooms } from "../data/hotel.js";
import { translate } from "../data/translations.js";

export function initHotelScene(canvas) {
  if (!canvas) return;

  const shell = canvas.closest(".scene-shell");
  const location = shell.querySelector("#scene-location span");
  const back = shell.querySelector("#scene-back");
  const detail = shell.querySelector("#scene-detail");
  const loading = shell.querySelector("#scene-loading");
  const fallback = shell.querySelector("#scene-fallback");
  const controls = [...shell.querySelectorAll("[data-scene-point]")];
  const scenes = {
    exterior: { label: "scene.location", detail: "scene.exterior", image: photos.hero },
    reception: { label: "scene.point.reception", detail: "scene.reception", image: photos.gallery1 },
    dining: { label: "scene.point.dining", detail: "scene.dining", image: photos.dining },
    pool: { label: "scene.point.pool", detail: "scene.pool", image: photos.pool },
    spa: { label: "scene.point.spa", detail: "scene.spa", image: photos.spa },
    lounges: { label: "scene.point.lounges", detail: "scene.lounges", image: photos.rooftop },
    corridor: { label: "scene.point.corridor", detail: "scene.corridor", image: photos.gallery5 },
    fitness: { label: "scene.point.fitness", detail: "scene.fitness", image: photos.fitness },
    beach: { label: "scene.point.beach", detail: "scene.beach", image: photos.beach }
  };
  rooms.forEach(room => {
    scenes[`room-${room.id}`] = {
      label: `room.${room.id}.name`,
      detail: `room.${room.id}.description`,
      image: room.photos[0] || room.image
    };
  });

  let current = "exterior";
  let selectedRoomId = rooms[0].id;
  let pan = 50;
  let dragging = false;
  let startX = 0;
  let startPan = 50;
  let currentLanguage = document.documentElement.lang || "en";
  let selectedMoment = "morning";
  let transition;
  const momentFilters = {
    morning: "sepia(.08) saturate(.95) brightness(1.04)",
    afternoon: "saturate(1.05) brightness(1.08)",
    sunset: "sepia(.22) saturate(.9) brightness(.92)",
    night: "saturate(.72) hue-rotate(5deg) brightness(.58)"
  };

  const t = (key, fallback = key) => {
    const value = translate(currentLanguage, key);
    return value === key ? fallback : value;
  };
  const render = () => {
    const scene = scenes[current];
    const room = current.startsWith("room-") ? rooms.find(item => `room-${item.id}` === current) : null;
    canvas.style.backgroundImage = `linear-gradient(rgba(0,0,0,.08), rgba(0,0,0,.08)), url("${scene.image}")`;
    canvas.style.backgroundPosition = `${pan}% 50%`;
    canvas.style.filter = current === "exterior" ? momentFilters[selectedMoment] : "";
    location.textContent = t(scene.label, room?.name || "Hotel exterior");
    detail.querySelector("strong").textContent = t(scene.label, room?.name || "Hotel exterior");
    detail.querySelector("p").textContent = room
      ? t("scene.roomDetails", "{size} · {capacity} guests · {view}")
        .replace("{size}", room.size)
        .replace("{capacity}", new Intl.NumberFormat(currentLanguage === "ar" ? "ar" : currentLanguage).format(room.capacity))
        .replace("{view}", t(`room.${room.id}.view`, room.view))
      : t(scene.detail, "Photographic view of a fictional hotel concept.");
    back.hidden = current === "exterior";
    shell.dataset.scene = current;
    const activePoint = current === "exterior" ? "building" : current === "dining" ? "dining" : room ? "rooms" : current;
    controls.forEach(button => {
      const selected = button.dataset.scenePoint === activePoint;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  };

  const openScene = id => {
    if (id === "rooms") id = `room-${selectedRoomId}`;
    if (!scenes[id]) return;
    window.clearTimeout(transition);
    loading?.classList.remove("is-hidden");
    transition = window.setTimeout(() => {
      current = id;
      pan = 50;
      render();
      loading?.classList.add("is-hidden");
    }, 140);
  };

  const pointerDown = event => {
    if (event.button !== undefined && event.button !== 0) return;
    dragging = true;
    startX = event.clientX;
    startPan = pan;
    canvas.classList.add("is-dragging");
    canvas.setPointerCapture?.(event.pointerId);
  };
  const pointerMove = event => {
    if (!dragging) return;
    const width = canvas.getBoundingClientRect().width || 1;
    pan = Math.max(0, Math.min(100, startPan - ((event.clientX - startX) / width) * 100));
    canvas.style.backgroundPosition = `${pan}% 50%`;
  };
  const pointerUp = event => {
    dragging = false;
    canvas.classList.remove("is-dragging");
    if (event.pointerId !== undefined) canvas.releasePointerCapture?.(event.pointerId);
  };
  const keyDown = event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? -1 : 1;
    pan = Math.max(0, Math.min(100, pan + direction * 8));
    canvas.style.backgroundPosition = `${pan}% 50%`;
  };
  const applyMoment = event => {
    selectedMoment = momentFilters[event.detail?.moment] ? event.detail.moment : "morning";
    if (current === "exterior") canvas.style.filter = momentFilters[selectedMoment];
  };
  const onOpenScene = event => openScene(event.detail?.scene);
  const onSelectRoom = event => {
    if (!rooms.some(room => room.id === event.detail?.roomId)) return;
    selectedRoomId = event.detail.roomId;
    if (current.startsWith("room-")) {
      current = `room-${selectedRoomId}`;
      render();
    }
  };
  const onLanguage = event => {
    currentLanguage = event.detail?.language || currentLanguage;
    canvas.setAttribute("aria-label", t("scene.canvas", "Interactive photographic view of the fictional SOLÉRA hotel"));
    render();
  };

  canvas.setAttribute("aria-label", t("scene.canvas", "Interactive photographic view of the fictional SOLÉRA hotel"));
  canvas.style.touchAction = "pan-y";
  fallback?.classList.add("is-hidden");
  canvas.addEventListener("pointerdown", pointerDown);
  canvas.addEventListener("pointermove", pointerMove);
  canvas.addEventListener("pointerup", pointerUp);
  canvas.addEventListener("pointercancel", pointerUp);
  canvas.addEventListener("keydown", keyDown);
  controls.forEach(button => button.addEventListener("click", () => {
    openScene(button.dataset.scenePoint === "building" ? "exterior" : button.dataset.scenePoint);
  }));
  back.addEventListener("click", () => openScene("exterior"));
  window.addEventListener("solera:open-scene", onOpenScene);
  window.addEventListener("solera:selected-room", onSelectRoom);
  window.addEventListener("solera:moment", applyMoment);
  window.addEventListener("solera:language", onLanguage);
  shell.querySelector("#scene-map-link")?.addEventListener("click", () => openScene("exterior"));
  window.addEventListener("solera:open-room", event => {
    if (rooms.some(room => room.id === event.detail?.roomId)) {
      selectedRoomId = event.detail.roomId;
      openScene(`room-${selectedRoomId}`);
    }
  });

  hotelFacilities.forEach(facility => {
    if (!scenes[facility.scene]) return;
    const mapButton = document.querySelector(`[data-facility-open="${facility.id}"]`);
    mapButton?.addEventListener("click", () => openScene(facility.scene));
  });

  loading?.classList.add("is-hidden");
  render();
  applyMoment({ detail: { moment: shell.querySelector(".time-option.active")?.dataset.moment || "morning" } });
}
