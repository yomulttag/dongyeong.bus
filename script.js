// 🚌 버스 데이터
const busData = {
  101: {
    name: "시내를 연결해주는 노선",
    stops: [{ name: "동영국제공항", img: "images/airport.png" },{ name: "동영힐스테이트 정문", img: "images/hillstate.png" },
      { name: "남동영 공영 차고지", img: "images/garage.png" },{ name: "블루타운 2차", img: "images/bluetowntwo.png" },
      { name: "블루타운 1차", img: "images/bluetownone.png" },{ name: "동영맨션", img: "images/mansion.png" },
      { name: "동영역", img: "images/dongyeongst.png" },{ name: "동영주공1단지", img: "images/jugong.png" },
      { name: "북동영역", img: "images/northdongyeongst.png" }],
    color: "#2980b9",
    map: "images/line1.png"
  },
  739: {
    name: "경선과 동영을 연결해주는 노선",
    stops: [{ name: "동영시청", img: "images/cityhall.png" },{ name: "동영 습지, 연못", img: "images/pond.png" },
      { name: "북동영 더퍼스트 아파트", img: "images/northdongyeongapt.png" },{ name: "북구", img: "images/northern.png" },
      { name: "유원지", img: "images/amusementpark.png" },{ name: "원령", img: "images/wonryeong.png" },
      { name: "아리1리", img: "images/arione.png" },{ name: "백림면", img: "images/beaklim.png" },
      { name: "경선읍", img: "images/gyeongseoneup.png" },{ name: "경선역", img: "images/gyeongseonst.png" }],
    color: "#2980b9",
    map: "images/line2.png"
  },
  급행1: {
    name: "외곽과 도심을 연결해주는 노선",
    stops: [{ name: "동영 습지, 연못", img: "images/pond.png" },{ name: "대한아파트(상행)", img: "images/daehanapt.png" },
      { name: "동영시청", img: "images/cityhall.png" },{ name: "블루타운1차", img: "images/bluetownone.png" },
      { name: "동영 해링턴 플레이스", img: "images/harrington.png" },{ name: "동영대학교 서문", img: "images/dongyeongunivwest.png" }],
    color: "#d82613",
    map: "images/express1.png"
  }
};

const menu = document.getElementById("menu");
let buttons = {};
const map = document.getElementById("map");

// 📌 버튼 만들기
for (let bus in busData) {
  const btn = document.createElement("button");
  btn.textContent = bus + "번";

  btn.onclick = () => showRoute(bus);

  menu.appendChild(btn);
  buttons[bus] = btn;
}

// 📌 정류장 이미지 표시
function showStopImage(img) {
  const image = document.getElementById("stopImage");

  image.src = img;
  image.style.display = "block";
}

// 📌 노선 표시 (핵심🔥)
function showRoute(bus) {
  const data = busData[bus];

  const title = document.getElementById("title");
  const list = document.getElementById("stops");

  title.textContent = data.name;
  title.style.color = data.color;

  list.innerHTML = "";

  data.stops.forEach(stop => {
  const li = document.createElement("li");
  li.textContent = stop.name;

  li.onclick = () => {
    showStopImage(stop.img);

    // ⭐ 기존 선택 제거
    const allStops = document.querySelectorAll("#stops li");
    allStops.forEach(el => el.classList.remove("active"));

    // ⭐ 현재 선택 강조
    li.classList.add("active");
  };

  li.style.borderLeft = "4px solid " + data.color;
  li.style.cursor = "pointer";

  list.appendChild(li);
  });

  // 버튼 강조
  for (let b in buttons) {
    buttons[b].classList.remove("active");
  }
  buttons[bus].classList.add("active");

  // 노선도 표시
  map.src = data.map;
  map.style.display = "block";
}

// 홈 클릭 시 새로고침
document.getElementById("home").onclick = () => {
  location.reload();
};
