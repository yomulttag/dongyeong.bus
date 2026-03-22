// 🚌 버스 데이터
const busData = {
  101: {
    name: "시내를 연결해주는 노선",
    stops: ["동영국제공항", "동영 힐스테이트 정문", "남동영 공영차고지", "블루타운2차", "블루타운1차", "동영맨션", "동영역", "동영주공1단지", "북동영역"],
    color: "#2980b9",
    map : "images/line1.PNG"
  },
  급행1: {
    name: "외곽과 도심을 연결해주는 노선",
    stops: ["동영 습지,연못", "대한아파트(상행)", "동영시청", "블루타운1차", "동영 해링턴 플레이스", "동영대학교 서문"],
    color: "#d82613",
    map : "images/express1.PNG"
  }
};

const menu = document.getElementById("menu");
let buttons = {}; // 버튼 저장용
const map = document.getElementById("map");

// 📌 버튼 만들기
for (let bus in busData) {
  const btn = document.createElement("button");
  btn.textContent = bus + "번";

  btn.onclick = () => showRoute(bus);

  menu.appendChild(btn);
  buttons[bus] = btn; // 버튼 저장
}

function showRoute(bus) {
  const data = busData[bus];

  const title = document.getElementById("title");
  const list = document.getElementById("stops");
  const map = document.getElementById("map");

  title.textContent = data.name;
  title.style.color = data.color;

  list.innerHTML = "";

  data.stops.forEach(stop => {
    const li = document.createElement("li");
    li.textContent = stop;
    li.style.borderLeft = "4px solid " + data.color;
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

document.getElementById("home").onclick = () => {
  location.reload();
};